import { Link } from 'react-router-dom';
import { MainsLogo } from './Illustrations.jsx';

export default function EtatVide({ titre, texte, lien }) {
  return (
    <div className="etat-vide" role="status">
      <MainsLogo className="etat-vide__motif" />
      <p className="etat-vide__titre">{titre}</p>
      {texte && <p>{texte}</p>}
      {lien && (
        <p>
          <Link to={lien.vers}>{lien.texte}</Link>
        </p>
      )}
    </div>
  );
}
