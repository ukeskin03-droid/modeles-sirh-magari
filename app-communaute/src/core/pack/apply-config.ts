/**
 * Applique la CONFIGURATION d'un pack à la communauté : identité, thème, vocabulaire,
 * état des modules, catégories, page d'accueil, réglages, logo et favicon.
 *
 * Renvoie la liste des remarques à montrer à l'utilisateur (ex. « ce pack mentionne un
 * module que cette application ne connaît pas »).
 */
import { loadCommunity, saveCommunity } from "@/core/community/service";
import { db, type JsonValue } from "@/core/db/client";
import { activeModules, allModules } from "@/core/modules/registry";
import { importPackMedia, type MediaImportReport } from "./media";
import { PackError, type Pack } from "./schema";

export async function applyPackConfig(pack: Pack): Promise<{ warnings: string[]; media: MediaImportReport }> {
  const { manifest } = pack;
  const warnings: string[] = [];
  const installed = allModules();

  // ── Modules : on vérifie d'abord qu'il en restera au moins un actif.
  // Ce que le pack ne mentionne pas garde sa valeur actuelle.
  const current = new Map((await db().moduleState.findMany()).map((state) => [state.key, state.enabled]));
  const states = new Map(installed.map((module) => [module.key, manifest.modules[module.key]?.enabled ?? current.get(module.key) ?? module.defaultEnabled]));
  if (activeModules(states).length === 0) {
    throw new PackError(["Ce pack désactive tous les modules : une communauté doit en garder au moins un actif."]);
  }
  for (const key of Object.keys(manifest.modules)) {
    if (!installed.some((module) => module.key === key)) {
      warnings.push(`Le module « ${key} » mentionné dans le pack n'existe pas dans cette application : il est ignoré.`);
    }
  }

  // ── Médias (dont le logo et le favicon, visibles sans connexion)
  const identityPaths = [manifest.identity.logo, manifest.identity.favicon].filter((path): path is string => Boolean(path));
  const media = await importPackMedia(pack.files, new Set(identityPaths));
  warnings.push(...media.warnings);
  const imageId = (path: string | undefined) => {
    if (!path) return null;
    const id = media.idByPath.get(path);
    if (!id) warnings.push(`Le fichier « ${path} » indiqué dans pack.json est absent du pack.`);
    return id ?? null;
  };

  // ── Configuration (un bloc absent du pack laisse le réglage actuel ; une installation
  // neuve a déjà les valeurs par défaut)
  const community = await loadCommunity();
  await saveCommunity({
    name: manifest.identity.name,
    subtitle: manifest.identity.subtitle,
    logoMediaId: imageId(manifest.identity.logo) ?? community.logoMediaId,
    faviconMediaId: imageId(manifest.identity.favicon) ?? community.faviconMediaId,
    theme: manifest.theme ?? community.theme,
    vocabulary: manifest.vocabulary ?? community.vocabulary,
    home: manifest.home ?? community.home,
    settings: manifest.settings ?? community.settings,
  });

  // ── État et réglages des modules
  for (const mod of installed) {
    const enabled = states.get(mod.key) ?? mod.defaultEnabled;
    const declared = manifest.modules[mod.key]?.settings as JsonValue | undefined;
    await db().moduleState.upsert({
      where: { key: mod.key },
      create: { key: mod.key, enabled, settings: declared ?? {} },
      update: { enabled, settings: declared },
    });
  }

  // ── Catégories (créées ou mises à jour ; aucune catégorie existante n'est supprimée)
  for (const [position, category] of manifest.categories.entries()) {
    const parent = await db().category.upsert({
      where: { path: category.slug },
      create: { path: category.slug, name: category.name, position },
      update: { name: category.name, position, parentId: null },
    });
    for (const [childPosition, child] of category.children.entries()) {
      const childPath = `${category.slug}/${child.slug}`;
      await db().category.upsert({
        where: { path: childPath },
        create: { path: childPath, name: child.name, position: childPosition, parentId: parent.id },
        update: { name: child.name, position: childPosition, parentId: parent.id },
      });
    }
  }

  return { warnings, media };
}
