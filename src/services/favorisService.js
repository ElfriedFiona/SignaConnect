// Favoris stockés uniquement sur l'appareil (localStorage) : aucun envoi vers un serveur.
export const CLE_FAVORIS = 'signaconnect.favoris';

export function stockageDisponible() {
  try {
    const test = '__signaconnect_test__';
    window.localStorage.setItem(test, '1');
    window.localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

function lire() {
  try {
    const brut = window.localStorage.getItem(CLE_FAVORIS);
    const valeur = brut ? JSON.parse(brut) : [];
    return Array.isArray(valeur) ? valeur.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function ecrire(liste) {
  try {
    window.localStorage.setItem(CLE_FAVORIS, JSON.stringify(liste));
    return true;
  } catch {
    return false;
  }
}

export function lister() {
  return lire();
}

export function estFavori(nom) {
  return lire().includes(nom);
}

export function ajouter(nom) {
  const liste = lire();
  if (!liste.includes(nom)) ecrire([...liste, nom]);
  return lire();
}

export function retirer(nom) {
  ecrire(lire().filter((n) => n !== nom));
  return lire();
}

export function vider() {
  ecrire([]);
  return lire();
}
