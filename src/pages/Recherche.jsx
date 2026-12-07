import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BarreRecherche from '../composants/BarreRecherche.jsx';
import CarteSigne from '../composants/CarteSigne.jsx';
import EtatVide from '../composants/EtatVide.jsx';
import { rechercher } from '../services/rechercheService.js';

export default function Recherche() {
  const [params, setParams] = useSearchParams();
  const [mot, setMot] = useState(params.get('q') ?? '');
  const termine = params.get('q') ?? mot;
  const vide = termine.trim() === '';
  const resultats = vide ? [] : rechercher(termine);

  function soumettre(valeur) {
    setParams(valeur.trim() === '' ? {} : { q: valeur });
  }

  return (
    <>
      <h1>Recherche</h1>
      <BarreRecherche
        valeur={mot}
        onChange={(valeur) => {
          setMot(valeur);
          setParams(valeur.trim() === '' ? {} : { q: valeur }, { replace: true });
        }}
        onSoumettre={soumettre}
      />

      {vide && <p className="invite">Tapez un mot français pour trouver son signe.</p>}

      {!vide && resultats.length === 0 && (
        <EtatVide
          titre="Aucun signe trouvé pour ce mot"
          texte="Vérifiez l'orthographe ou parcourez le catalogue."
          lien={{ vers: '/catalogue', texte: 'Parcourir le catalogue' }}
        />
      )}

      {resultats.length > 0 && (
        <>
          <p aria-live="polite">
            {resultats.length} {resultats.length > 1 ? 'résultats' : 'résultat'}
          </p>
          <ul className="grille grille--signes">
            {resultats.map((s) => (
              <CarteSigne key={s.nom} signe={s} />
            ))}
          </ul>
        </>
      )}
    </>
  );
}
