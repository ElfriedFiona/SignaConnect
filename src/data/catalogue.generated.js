// Fichier généré par generateCatalogue.mtl à partir de catalogue_app.xmi.
// Ne pas modifier à la main, sauf dans la zone protégée située en fin de fichier.

export const LANGUE = { code: 'lsf', nom: 'Langue des signes française' };

export const CATEGORIES = {
  salutations: { name: 'salutations', ordre: 1 },
  famille: { name: 'famille', ordre: 2 },
  vie_quotidienne: { name: 'vie_quotidienne', ordre: 3 }
};

export const ENTREES = {
  bonjour: {
    name: 'bonjour',
    motFrancais: 'bonjour',
    description: '',
    categorie: 'salutations',
    videos: {
      v1: { url: 'bonjour.webm', licence: 'licence_exemple', statut: 'NON_VALIDE' }
    }
  },
  merci: {
    name: 'merci',
    motFrancais: 'merci',
    description: '',
    categorie: 'salutations',
    videos: {
      v1: { url: 'merci.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  non_merci: {
    name: 'non_merci',
    motFrancais: 'non merci',
    description: '',
    categorie: 'salutations',
    videos: {
      v1: { url: 'non-merci.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  maman: {
    name: 'maman',
    motFrancais: 'maman',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'maman.webm', licence: 'Wikimedia Commons', statut: 'NON_VALIDE' }
    }
  },
  papa: {
    name: 'papa',
    motFrancais: 'papa',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'papa.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  soeur: {
    name: 'soeur',
    motFrancais: 'sœur',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'soeur.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  frere: {
    name: 'frere',
    motFrancais: 'frère',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'frere.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  cousin: {
    name: 'cousin',
    motFrancais: 'cousin',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'cousin.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  famille: {
    name: 'famille',
    motFrancais: 'famille',
    description: '',
    categorie: 'famille',
    videos: {
      v1: { url: 'famille.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  maison: {
    name: 'maison',
    motFrancais: 'maison',
    description: '',
    categorie: 'vie_quotidienne',
    videos: {
      v1: { url: 'maison.webm', licence: 'Wikimedia Commons', statut: 'NON_VALIDE' }
    }
  },
  vetement: {
    name: 'vetement',
    motFrancais: 'vêtement',
    description: '',
    categorie: 'vie_quotidienne',
    videos: {
      v1: { url: 'vetement.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  chaussure: {
    name: 'chaussure',
    motFrancais: 'chaussure',
    description: '',
    categorie: 'vie_quotidienne',
    videos: {
      v1: { url: 'chaussure.webm', licence: 'Elix (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  },
  ma_mes: {
    name: 'ma_mes',
    motFrancais: 'ma, mes',
    description: '',
    categorie: 'vie_quotidienne',
    videos: {
      v1: { url: 'ma-mes.webm', licence: 'Laura Jauvert, Lingua Libre (Wikimedia Commons)', statut: 'NON_VALIDE' }
    }
  }
};

export const SEQUENCES = {
  salut: { name: 'salut', phrase: 'bonjour merci', entrees: { p1: 'bonjour', p2: 'merci' } }
};

// Start of user code fonctionsManuelles
export function normaliser(texte) {
  return texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export function rechercher(mot) {
  const cle = normaliser(mot);
  if (cle === '') {
    return Array.of();
  }
  return Object.values(ENTREES).filter(function (entree) {
    return normaliser(entree.motFrancais).includes(cle);
  });
}
// End of user code
