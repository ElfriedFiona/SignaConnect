import { useState } from 'react';
import { getLangue } from '../services/catalogueService.js';
import { useFavoris } from '../services/useFavoris.js';
import { VERSION } from '../version.js';

export default function Parametres() {
  const favoris = useFavoris();
  const [confirmation, setConfirmation] = useState(false);
  const langue = getLangue();

  return (
    <>
      <h1>Paramètres</h1>
      <dl className="infos">
        <dt>Version</dt>
        <dd>{VERSION}</dd>
        <dt>Langue des signes</dt>
        <dd>{langue.nom}</dd>
        <dt>Contenu non validé</dt>
        <dd>
          Les signes sont présentés avec la mention « non validé » tant qu'une personne sourde ou un
          interprète ne les a pas vérifiés.
        </dd>
        <dt>Données personnelles</dt>
        <dd>
          Aucune donnée n'est collectée. Vos favoris restent dans votre navigateur, sur cet
          appareil.
        </dd>
      </dl>

      <h2>Favoris</h2>
      {!confirmation ? (
        <button
          type="button"
          className="bouton bouton--discret"
          disabled={!favoris.disponible}
          onClick={() => setConfirmation(true)}
        >
          Effacer mes favoris
        </button>
      ) : (
        <div role="alertdialog" aria-label="Confirmer l'effacement des favoris" className="alerte">
          <p>Effacer tous vos favoris ? Cette action est définitive.</p>
          <div className="barre-actions">
            <button
              type="button"
              className="bouton"
              onClick={() => {
                favoris.vider();
                setConfirmation(false);
              }}
            >
              Effacer
            </button>
            <button
              type="button"
              className="bouton bouton--discret"
              onClick={() => setConfirmation(false)}
            >
              Annuler
            </button>
          </div>
        </div>
      )}
      {!favoris.disponible && (
        <p className="invite">Le stockage local est bloqué par votre navigateur.</p>
      )}
    </>
  );
}
