import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EtatVide from '../composants/EtatVide.jsx';
import LecteurVideo from '../composants/LecteurVideo.jsx';
import MentionNonValide from '../composants/MentionNonValide.jsx';
import { getExpression } from '../services/catalogueService.js';

export default function DetailExpression() {
  const { nom } = useParams();
  const expression = getExpression(nom);
  // index : -1 = lecture non commencée ; signes.length = séquence terminée
  const [index, setIndex] = useState(-1);
  const [manquants, setManquants] = useState([]);

  if (!expression) {
    return (
      <EtatVide
        titre="Expression introuvable"
        lien={{ vers: '/expressions', texte: 'Revenir aux expressions' }}
      />
    );
  }

  const { signes } = expression;
  const termine = index >= signes.length;
  const courant = index >= 0 && !termine ? signes[index] : null;
  const nonValide = signes.some((s) => s.nonValide);

  // Si une vidéo manque, on le signale et on passe à l'élément suivant (F-06).
  function signalerManquante() {
    if (!courant) return;
    setManquants((m) => (m.includes(courant.motFrancais) ? m : [...m, courant.motFrancais]));
    setIndex((i) => i + 1);
  }

  return (
    <article>
      <p className="fil">
        <Link to="/expressions">Expressions</Link>
      </p>
      <h1>{expression.phrase}</h1>
      {nonValide && (
        <p className="alerte">
          <MentionNonValide /> Les signes de cette expression n'ont pas été vérifiés.
        </p>
      )}

      <ol className="sequence" aria-label="Signes de l'expression, dans l'ordre">
        {signes.map((s, i) => (
          <li key={s.nom} aria-current={i === index ? 'step' : undefined}>
            <Link to={`/signe/${s.nom}`}>{s.motFrancais}</Link>
          </li>
        ))}
      </ol>

      <div className="lecture" aria-live="polite">
        {courant && (
          <>
            <p className="lecture__etat">
              Signe {index + 1} sur {signes.length} : <strong>{courant.motFrancais}</strong>
            </p>
            <LecteurVideo
              url={courant.videos[0]?.url}
              titre={courant.motFrancais}
              lectureAuto
              onEnded={() => setIndex((i) => i + 1)}
              onErreur={signalerManquante}
            />
          </>
        )}
        {termine && <p className="lecture__etat">Séquence terminée.</p>}
        {manquants.length > 0 && (
          <p className="alerte" role="status">
            Vidéo indisponible pour : {manquants.join(', ')}. La lecture est passée au signe
            suivant.
          </p>
        )}
      </div>

      <div className="barre-actions">
        <button
          type="button"
          className="bouton"
          onClick={() => {
            setManquants([]);
            setIndex(0);
          }}
        >
          {index < 0 ? 'Lire' : 'Recommencer'}
        </button>
        <button
          type="button"
          className="bouton bouton--discret"
          disabled={index <= 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          Précédent
        </button>
        <button
          type="button"
          className="bouton bouton--discret"
          disabled={index < 0 || termine}
          onClick={() => setIndex((i) => i + 1)}
        >
          Suivant
        </button>
      </div>
    </article>
  );
}
