import { Link, useParams } from 'react-router-dom';
import EtatVide from '../composants/EtatVide.jsx';
import { Icone } from '../composants/Illustrations.jsx';
import LecteurVideo from '../composants/LecteurVideo.jsx';
import MentionNonValide from '../composants/MentionNonValide.jsx';
import { getExpressionsContenant, getSigne, libelle } from '../services/catalogueService.js';
import { useFavoris } from '../services/useFavoris.js';

export default function FicheSigne() {
  const { nom } = useParams();
  const favoris = useFavoris();
  const signe = getSigne(nom);

  if (!signe) {
    return (
      <EtatVide
        titre="Signe introuvable"
        texte="Ce signe n'existe pas ou n'est plus dans le catalogue."
        lien={{ vers: '/catalogue', texte: 'Revenir au catalogue' }}
      />
    );
  }

  const expressions = getExpressionsContenant(signe.nom);
  const favori = favoris.estFavori(signe.nom);

  return (
    <article className="fiche">
      <p className="fil">
        <Link to={`/catalogue/${signe.categorie}`}>{libelle(signe.categorie)}</Link>
      </p>
      <h1>{signe.motFrancais}</h1>
      {signe.nonValide && (
        <p className="alerte">
          <MentionNonValide /> Ce signe n'a pas été vérifié par une personne sourde ou un
          interprète. Utilisez-le comme aide, pas comme référence.
        </p>
      )}

      {signe.videos.map((video, i) => (
        <figure key={video.url} className="figure-video">
          <LecteurVideo url={video.url} titre={signe.motFrancais} />
          <figcaption>
            {signe.videos.length > 1 ? `Vidéo ${i + 1} sur ${signe.videos.length}. ` : ''}
            Licence : {video.licence}
          </figcaption>
        </figure>
      ))}

      <p className="fiche__description">{signe.description || 'Aucune description pour ce signe pour le moment.'}</p>

      <p>
        <button
          type="button"
          className={favori ? 'bouton bouton--actif' : 'bouton'}
          aria-pressed={favori}
          disabled={!favoris.disponible}
          onClick={() => favoris.basculer(signe.nom)}
        >
          <Icone nom="favoris" className={favori ? 'icone--plein' : ''} />
          {favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        </button>
      </p>
      {!favoris.disponible && (
        <p className="invite">
          Les favoris sont désactivés : votre navigateur bloque le stockage local.
        </p>
      )}

      {expressions.length > 0 && (
        <section aria-labelledby="titre-expr">
          <h2 id="titre-expr">Expressions qui contiennent ce signe</h2>
          <ul className="liste-liens">
            {expressions.map((e) => (
              <li key={e.nom}>
                <Link to={`/expression/${e.nom}`}>{e.phrase}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
