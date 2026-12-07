import { Link } from 'react-router-dom';
import { libelle } from '../services/catalogueService.js';
import MentionNonValide from './MentionNonValide.jsx';
import VignetteVideo from './VignetteVideo.jsx';

export default function CarteSigne({ signe, action }) {
  return (
    <li className="carte-signe">
      <Link to={`/signe/${signe.nom}`} className="carte-signe__lien">
        <VignetteVideo url={signe.videos[0]?.url} />
        <span className="carte-signe__texte">
          <span className="carte-signe__mot">{signe.motFrancais}</span>{' '}
          <span className="carte-signe__categorie">{libelle(signe.categorie)}</span>
        </span>
      </Link>
      <div className="carte-signe__pied">
        {signe.nonValide && <MentionNonValide />}
        {action}
      </div>
    </li>
  );
}
