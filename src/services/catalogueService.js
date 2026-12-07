// Seul point d'accès aux données du catalogue (règle d'architecture : les pages
// n'importent jamais catalogue.generated.js directement).
import { LANGUE, CATEGORIES, ENTREES, SEQUENCES } from '../data/catalogue.generated.js';

/** Transforme une entrée du fichier généré en objet Signe pratique à afficher. */
export function adapterSigne(entree) {
  const videos = Object.values(entree.videos);
  return {
    nom: entree.name,
    motFrancais: entree.motFrancais,
    description: entree.description,
    categorie: entree.categorie,
    videos,
    // RG06 : tant qu'une vidéo n'est pas validée, le signe porte la mention « non validé »
    nonValide: videos.some((v) => v.statut !== 'VALIDE')
  };
}

/** Libellé affichable d'un identifiant de catégorie (vie_quotidienne → vie quotidienne). */
export function libelle(nom) {
  return String(nom).replaceAll('_', ' ');
}

export function getLangue() {
  return { code: LANGUE.code, nom: LANGUE.nom };
}

export function getCategories() {
  return Object.values(CATEGORIES)
    .map((c) => ({ nom: c.name, ordre: c.ordre }))
    .sort((a, b) => a.ordre - b.ordre);
}

export function getSignes() {
  return Object.values(ENTREES).map(adapterSigne);
}

export function getSignesParCategorie(categorie) {
  return getSignes().filter((s) => s.categorie === categorie);
}

export function getSigne(nom) {
  const entree = ENTREES[nom];
  return entree ? adapterSigne(entree) : null;
}

function adapterExpression(sequence) {
  const signes = Object.values(sequence.entrees)
    .map((nom) => getSigne(nom))
    .filter(Boolean);
  return { nom: sequence.name, phrase: sequence.phrase, signes };
}

export function getExpressions() {
  return Object.values(SEQUENCES).map(adapterExpression);
}

export function getExpression(nom) {
  const sequence = SEQUENCES[nom];
  return sequence ? adapterExpression(sequence) : null;
}

export function getExpressionsContenant(nomSigne) {
  return getExpressions().filter((e) => e.signes.some((s) => s.nom === nomSigne));
}

export function catalogueVide() {
  return Object.keys(ENTREES).length === 0;
}
