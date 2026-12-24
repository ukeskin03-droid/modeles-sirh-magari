/**
 * NON-RÉGRESSION — problèmes trouvés lors de la relecture complète.
 */
import { beforeEach, describe, expect, it } from "vitest";
import { safeInternalPath } from "@/core/auth/constants";
import { acceptInvitation, authenticate, createInvitation, createInvitedUser, setUserActive } from "@/core/auth/users";
import { saveCategoryTree } from "@/core/categories/service";
import { loadCommunity, saveCommunity } from "@/core/community/service";
import { db } from "@/core/db/client";
import { applyPackConfig } from "@/core/pack/apply-config";
import { parsePackManifest } from "@/core/pack/schema";
import { forgetQuizCategories, answerCurrentQuestion, deleteQuestion, getAttemptView, saveQuestion, saveQuiz, startAttempt } from "@/modules/quiz/service";
import type { QuestionInput } from "@/modules/quiz/model";
import { resetDatabase } from "./support/database";

beforeEach(resetDatabase);

const question = (statement: string, labels = ["bon", "faux A", "faux B"], categoryId: string | null = null): QuestionInput => ({
  type: "single",
  statement,
  explanation: "",
  difficulty: 1,
  categoryId,
  options: labels.map((label, index) => ({ label, isCorrect: index === 0 })),
});

async function quizWith(questionIds: string[]) {
  return saveQuiz(null, { title: "Essai", description: "", status: "published", modes: "both", selection: "manual", questionIds, rules: [] });
}

async function shownQuestion(attemptId: string) {
  const view = await getAttemptView(attemptId, "u1");
  if (view.phase !== "question") throw new Error(`phase inattendue : ${view.phase}`);
  return view;
}

describe("quiz : les corrections ne cassent pas les tentatives", () => {
  it("corriger le texte d'une réponse conserve la tentative en cours et le détail des résultats", async () => {
    const id = await saveQuestion(null, question("Q1"));
    const quizId = await quizWith([id]);
    const finished = await startAttempt(quizId, "u1", "evaluation");
    const good = (await db().questionOption.findFirstOrThrow({ where: { questionId: id, label: "bon" } })).id;
    await answerCurrentQuestion(finished, "u1", [good]);
    const running = await startAttempt(quizId, "u1", "evaluation");

    await saveQuestion(id, question("Q1", ["bon", "faux A corrigé", "faux B"]));
    expect((await shownQuestion(running)).question.options).toHaveLength(3);
    const view = await getAttemptView(finished, "u1");
    if (view.phase !== "finished") throw new Error("non terminé");
    expect(view.reviews[0].options.filter((option) => option.selected).map((option) => option.label)).toEqual(["bon"]);

    // Réponse ajoutée et réponse retirée : la tentative en cours suit.
    await saveQuestion(id, question("Q1", ["bon", "faux B", "nouveau"]));
    expect((await shownQuestion(running)).question.options.map((option) => option.label).sort()).toEqual(["bon", "faux B", "nouveau"]);
  });

  it("supprimer une question laisse la tentative se poursuivre, et vide le quiz en brouillon", async () => {
    const first = await saveQuestion(null, question("Q1"));
    const second = await saveQuestion(null, question("Q2"));
    const quizId = await quizWith([first, second]);
    const attempt = await startAttempt(quizId, "u1", "evaluation");
    const current = (await shownQuestion(attempt)).question.id;

    await deleteQuestion(current);
    const view = await shownQuestion(attempt);
    expect(view.total).toBe(1);
    expect(view.question.id).not.toBe(current);

    await deleteQuestion(view.question.id);
    expect((await db().quiz.findUniqueOrThrow({ where: { id: quizId } })).status).toBe("draft");
  });

  it("un quiz repassé en brouillon n'est plus consultable en cours de route", async () => {
    const quizId = await quizWith([await saveQuestion(null, question("Q1"))]);
    const attempt = await startAttempt(quizId, "u1", "evaluation");
    await db().quiz.update({ where: { id: quizId }, data: { status: "draft" } });
    await expect(getAttemptView(attempt, "u1")).rejects.toThrow("notAvailable");
  });
});

describe("catégories supprimées", () => {
  it("les questions perdent leur catégorie et le tirage concerné repasse en brouillon", async () => {
    await saveCategoryTree([{ name: "Paie", children: [] }]);
    const category = await db().category.findFirstOrThrow();
    const id = await saveQuestion(null, question("Q1", undefined, category.id));
    const quizId = await saveQuiz(null, { title: "Tirage", description: "", status: "published", modes: "both", selection: "rules", questionIds: [], rules: [{ categoryId: category.id, difficulty: null, count: 1 }] });

    await saveCategoryTree([], forgetQuizCategories);
    expect((await db().question.findUniqueOrThrow({ where: { id } })).categoryId).toBeNull();
    expect((await db().quiz.findUniqueOrThrow({ where: { id: quizId } })).status).toBe("draft");
    expect(await db().quizRule.count()).toBe(0);
  });
});

describe("connexion", () => {
  it("refuse les redirections vers un autre site", () => {
    for (const value of ["/\t/site.example", "/\n/site.example", "//site.example", "/\\site.example", "https://site.example"]) {
      expect(safeInternalPath(value)).toBe("/");
    }
    expect(safeInternalPath("/quiz?mode=a%20b")).toBe("/quiz?mode=a%20b");
  });

  it("des essais envoyés en même temps sont bloqués après 8", async () => {
    const results = await Promise.all(Array.from({ length: 20 }, () => authenticate("cible@exemple.test", "mauvais-mot-de-passe")));
    expect(results.filter((result) => result.status === "invalid")).toHaveLength(8);
    expect(results.filter((result) => result.status === "locked")).toHaveLength(12);
  });

  it("une désactivation annule les liens d'invitation en circulation", async () => {
    const { userId } = await createInvitedUser({ name: "Test", email: "t@exemple.test", role: "reader" });
    const token = await createInvitation(userId);
    await setUserActive(userId, false, "autre");
    await setUserActive(userId, true, "autre");
    expect(await acceptInvitation(token, "un-mot-de-passe-long")).toBeNull();
  });
});

describe("pack partiel", () => {
  it("ne réinitialise pas les réglages absents du pack", async () => {
    await saveCommunity({ name: "Avant", vocabulary: { "news.item": { singular: "Info", plural: "Infos" } }, settings: { ...(await loadCommunity()).settings, sharePreview: "neutral" } });
    await applyPackConfig({ manifest: parsePackManifest({ formatVersion: 1, identity: { name: "Après" } }), files: new Map() });
    const community = await loadCommunity();
    expect(community.name).toBe("Après");
    expect(community.settings.sharePreview).toBe("neutral");
    expect(community.vocabulary["news.item"]?.singular).toBe("Info");
  });
});
