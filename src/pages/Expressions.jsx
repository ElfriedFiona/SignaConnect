import { Link } from 'react-router-dom';
import EtatVide from '../composants/EtatVide.jsx';
import { getExpressions } from '../services/catalogueService.js';

export default function Expressions() {
  const expressions = getExpressions();
  return (
    <>
      <h1>Expressions</h1>
      {expressions.length === 0 ? (
        <EtatVide titre="Aucune expression disponible pour le moment" />
      ) : (
        <ul className="grille grille--signes">
          {expressions.map((e) => (
            <li key={e.nom}>
              <Link to={`/expression/${e.nom}`} className="tuile">
                <span className="tuile__titre">{e.phrase}</span>{' '}
                <span className="tuile__detail">
                  {e.signes.length} {e.signes.length > 1 ? 'signes' : 'signe'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
