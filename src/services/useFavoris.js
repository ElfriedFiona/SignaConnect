import { useCallback, useState } from 'react';
import * as favoris from './favorisService.js';

/** Hook React autour de FavorisService : garde la liste à jour dans l'interface. */
export function useFavoris() {
  const [noms, setNoms] = useState(() => favoris.lister());
  const disponible = favoris.stockageDisponible();

  const basculer = useCallback((nom) => {
    setNoms(favoris.estFavori(nom) ? favoris.retirer(nom) : favoris.ajouter(nom));
  }, []);
  const retirer = useCallback((nom) => setNoms(favoris.retirer(nom)), []);
  const vider = useCallback(() => setNoms(favoris.vider()), []);

  return { noms, disponible, basculer, retirer, vider, estFavori: (nom) => noms.includes(nom) };
}
