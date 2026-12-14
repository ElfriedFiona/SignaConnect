// Seul point d'accès aux données du catalogue (règle d'architecture : les pages
// n'importent jamais catalogue.generated.js directement).
// Ce fichier lit le format produit par la chaîne IDM : tableaux, champs `id` et
// `categorieNom`, LANGUE = 'lsf'.
import { LANGUE, CATEGORIES, ENTREES, SEQUENCES } from '../data/catalogue.generated.js';

const NOMS_LANGUES = { lsf: 'Langue des signes française' };

/** Transforme une entrée du fichier généré en objet Signe pratique à afficher. */
export function adapterSigne(entree) {
  return {
    nom: entree.id,
    motFrancais: entree.motFrancais,
    description: entree.description,
    categorie: entree.categorieNom,
    videos: entree.videos,
    // RG06 : tant qu'une vidéo n'est pas validée, le signe porte la mention « non validé »
    nonValide: entree.videos.some((v) => v.statut !== 'VALIDE')
  };
}

/** Libellé lisible d'un nom de catégorie : vie_quotidienne devient « Vie quotidienne ». */
export function libelle(nom) {
  const texte = String(nom ?? '').replace(/_/g, ' ').trim();
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

export function getLangue() {
  return { code: LANGUE, nom: NOMS_LANGUES[LANGUE] ?? LANGUE };
}

export function getCategories() {
  return CATEGORIES.map((c) => ({ nom: c.nom, ordre: c.ordre })).sort((a, b) => a.ordre - b.ordre);
}

export function getSignes() {
  return ENTREES.map(adapterSigne);
}

export function getSignesParCategorie(categorie) {
  return getSignes().filter((s) => s.categorie === categorie);
}

export function getSigne(nom) {
  const entree = ENTREES.find((e) => e.id === nom);
  return entree ? adapterSigne(entree) : null;
}

function adapterExpression(sequence) {
  const signes = sequence.entrees.map((nom) => getSigne(nom)).filter(Boolean);
  return { nom: sequence.id, phrase: sequence.phrase, signes };
}

export function getExpressions() {
  return SEQUENCES.map(adapterExpression);
}

export function getExpression(nom) {
  const sequence = SEQUENCES.find((s) => s.id === nom);
  return sequence ? adapterExpression(sequence) : null;
}

export function getExpressionsContenant(nomSigne) {
  return getExpressions().filter((e) => e.signes.some((s) => s.nom === nomSigne));
}

export function catalogueVide() {
  return ENTREES.length === 0;
}
