/**
 * DÉMONSTRATION : les deux communautés d'exemple côte à côte.
 *
 *   npm run demo
 *
 * Le MÊME code (construit une seule fois) est lancé deux fois, avec deux dossiers de
 * données différents :
 *   http://localhost:3001  → donnees/peopledoc
 *   http://localhost:3002  → donnees/copropriete
 * C'est exactement le principe « une installation = le code + un dossier de données ».
 *
 * Si la démonstration tourne déjà (elle démarre seule à l'ouverture d'un codespace),
 * relancer la commande arrête l'ancienne et repart avec la dernière version du code.
 */
import fs from "node:fs";
import path from "node:path";
import { chargerEnv, dossierDe, executer, exigerPortLibre, lancer, mettreBaseANiveau, portLibre, racine } from "./outils.mjs";

chargerEnv();

const communautes = [
  { nom: "peopledoc", port: "3001" },
  { nom: "copropriete", port: "3002" },
];

// 0. Arrêter la démonstration précédente, dont le numéro de processus est noté dans ce fichier.
const fichierPid = path.join(racine, "donnees", ".demo.pid");
const lirePid = () => (fs.existsSync(fichierPid) ? Number(fs.readFileSync(fichierPid, "utf8")) : 0);
const enVie = (pid) => {
  try {
    process.kill(pid, 0);
    // Sous Linux, on vérifie que ce numéro désigne toujours la démonstration.
    const commande = `/proc/${pid}/cmdline`;
    return !fs.existsSync(commande) || fs.readFileSync(commande, "utf8").includes("demo.mjs");
  } catch {
    return false;
  }
};
const portsLibres = async () => (await Promise.all(communautes.map(({ port }) => portLibre(port)))).every(Boolean);

const ancienne = lirePid();
if (ancienne && ancienne !== process.pid && enVie(ancienne)) {
  if (await portsLibres()) {
    console.log("\n  La démonstration est déjà en cours de préparation dans un autre terminal : patientez quelques minutes.\n");
    process.exit(0);
  }
  console.log("\n  Arrêt de la démonstration précédente…");
  process.kill(ancienne, "SIGTERM");
  for (let essai = 0; essai < 50 && !(await portsLibres()); essai++) await new Promise((suite) => setTimeout(suite, 200));
}
for (const { port } of communautes) await exigerPortLibre(port);

fs.mkdirSync(path.dirname(fichierPid), { recursive: true });
fs.writeFileSync(fichierPid, String(process.pid));

// 1. Charger les exemples (seulement si le dossier de données n'existe pas encore).
for (const { nom } of communautes) {
  if (!fs.existsSync(path.join(racine, dossierDe(nom), "base.db"))) executer("tsx", ["scripts/amorcer.ts", nom]);
  else mettreBaseANiveau({ DATA_DIR: dossierDe(nom) });
}

// 2. Construire l'application (une seule fois pour les deux communautés).
executer("next", ["build"]);

// 3. Lancer les deux installations.
const serveurs = communautes.map(({ nom, port }) => lancer("next", ["start"], { DATA_DIR: dossierDe(nom), PORT: port }));
// Si l'un des serveurs s'arrête (erreur au démarrage…), on arrête tout plutôt que de
// laisser croire que la démonstration fonctionne.
for (const serveur of serveurs) serveur.on("exit", (code) => {
  if (code) {
    serveurs.forEach((autre) => autre.kill());
    process.exit(code);
  }
});
console.log("\n  PeopleDoc    → http://localhost:3001\n  Copropriété  → http://localhost:3002\n  (Ctrl+C pour arrêter)\n");

const arreter = () => serveurs.forEach((serveur) => serveur.kill());
process.on("SIGINT", arreter);
process.on("SIGTERM", arreter);
