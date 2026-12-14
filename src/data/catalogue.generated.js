
// Fichier généré par Acceleo à partir du modèle AppCatalog.

export const LANGUE = 'lsf';

export const CATEGORIES = [
  { nom: 'salutations', ordre: 1 }
,  { nom: 'famille', ordre: 2 }
,  { nom: 'vie_quotidienne', ordre: 3 }
];

export const ENTREES = [
  {
    id: 'bonjour',
    motFrancais: 'bonjour',
    description: '',
    categorieNom: 'salutations',
    videos: [
      { url: 'bonjour.webm', licence: 'licence_exemple', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'merci',
    motFrancais: 'merci',
    description: '',
    categorieNom: 'salutations',
    videos: [
      { url: 'merci.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'non_merci',
    motFrancais: 'non merci',
    description: '',
    categorieNom: 'salutations',
    videos: [
      { url: 'non-merci.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'maman',
    motFrancais: 'maman',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'maman.webm', licence: 'Wikimedia Commons', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'papa',
    motFrancais: 'papa',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'papa.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'soeur',
    motFrancais: 'sœur',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'soeur.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'frere',
    motFrancais: 'frère',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'frere.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'cousin',
    motFrancais: 'cousin',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'cousin.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'famille',
    motFrancais: 'famille',
    description: '',
    categorieNom: 'famille',
    videos: [
      { url: 'famille.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'maison',
    motFrancais: 'maison',
    description: '',
    categorieNom: 'vie_quotidienne',
    videos: [
      { url: 'maison.webm', licence: 'Wikimedia Commons', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'vetement',
    motFrancais: 'vêtement',
    description: '',
    categorieNom: 'vie_quotidienne',
    videos: [
      { url: 'vetement.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'chaussure',
    motFrancais: 'chaussure',
    description: '',
    categorieNom: 'vie_quotidienne',
    videos: [
      { url: 'chaussure.webm', licence: 'Elix (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
,  {
    id: 'ma_mes',
    motFrancais: 'ma, mes',
    description: '',
    categorieNom: 'vie_quotidienne',
    videos: [
      { url: 'ma-mes.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    ]
  }
];

export const SEQUENCES = [
  {
    id: 'salut',
    phrase: 'bonjour merci',
    entrees: ['bonjour','merci']
  }
];


// Zone protégée : ce code est conservé à chaque génération.

export function rechercher(mot) {
  const cle = (texte) => texte.normalize('NFD').replace(/\p{M}/gu, '').replace(/\u0153/g, 'oe').replace(/\u00e6/g, 'ae').toLowerCase().trim();
  return ENTREES.filter((e) => cle(e.motFrancais).includes(cle(mot)));
}



