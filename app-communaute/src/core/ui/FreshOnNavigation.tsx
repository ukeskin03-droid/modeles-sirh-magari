"use client";

/**
 * PAGE NEUVE À CHAQUE VISITE
 *
 * Next.js garde en mémoire les dernières pages visitées, avec ce qui était saisi dans
 * leurs champs. Sans précaution, rouvrir une fiche pouvait montrer un ancien texte, et
 * « Enregistrer » écraser la version à jour. Ici, chaque nouvelle visite (clic sur un
 * lien) repart des données du serveur ; le bouton « Retour » du navigateur, lui,
 * retrouve toujours la saisie en cours.
 */
import { useRouter } from "next/navigation";
import { Fragment, type ReactNode } from "react";

export function FreshOnNavigation({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter();
  return <Fragment key={bfcacheId}>{children}</Fragment>;
}
