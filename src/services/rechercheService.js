// La normalisation et le filtrage sont écrits dans le gabarit Acceleo, donc produits dans
// le fichier généré : on s'appuie dessus, sans les recopier.
import { rechercher as rechercherDansCatalogue } from '../data/catalogue.generated.js';
import { adapterSigne } from './catalogueService.js';

/**
 * Cherche les signes dont le mot français correspond au texte saisi,
 * sans tenir compte de la casse ni des accents. Un champ vide ne lance rien.
 */
export function rechercher(mot) {
  if (typeof mot !== 'string' || mot.trim() === '') return [];
  return rechercherDansCatalogue(mot).map(adapterSigne);
}
