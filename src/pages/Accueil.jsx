import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BarreRecherche from '../composants/BarreRecherche.jsx';
import EtatVide from '../composants/EtatVide.jsx';
import { Icone, MainsLogo, MotifCategorie } from '../composants/Illustrations.jsx';
import VignetteVideo from '../composants/VignetteVideo.jsx';
import {
  catalogueVide,
  getCategories,
  getExpressions,
  getLangue,
  getSignesParCategorie,
  libelle
} from '../services/catalogueService.js';

export default function Accueil() {
  const [mot, setMot] = useState('');
  const navigate = useNavigate();
  const langue = getLangue();

  if (catalogueVide()) {
    return (
      <EtatVide
        titre="Le catalogue est vide pour le moment"
        texte="Aucun signe n'a encore été publié."
      />
    );
  }

  return (
    <>
      <section className="presentation">
        <div className="presentation__texte">
          <p className="badge">Bienvenue sur SignaConnect !</p>
          <h1>
            Trouvez un signe, regardez-le, <em>retenez-le.</em>
          </h1>
          <p>
            Des vidéos classées par catégorie pour apprendre la {langue.nom} (LSF), et des
            expressions à regarder signe après signe.
          </p>
          <BarreRecherche
            valeur={mot}
            onChange={setMot}
            onSoumettre={(valeur) => navigate(`/recherche?q=${encodeURIComponent(valeur)}`)}
          />
        </div>
        <div className="presentation__visuel" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="presentation__forme">
            <path d="M330 20c50 40 90 120 50 200s-120 140-200 150S20 330 40 230 90 70 170 40s110-40 160-20z" />
          </svg>
          <MainsLogo className="presentation__main" />
        </div>
      </section>

      <section aria-labelledby="titre-categories">
        <h2 id="titre-categories">Catégories</h2>
        <ul className="grille grille--categories">
          {getCategories().map((c, i) => {
            const nombre = getSignesParCategorie(c.nom).length;
            return (
              <li key={c.nom}>
                <Link to={`/catalogue/${c.nom}`} className={`tuile tuile--v${i % 4}`}>
                  <MotifCategorie indice={i} />
                  <span className="tuile__titre">{libelle(c.nom)}</span>{' '}
                  <span className="tuile__detail">
                    {nombre} {nombre > 1 ? 'signes' : 'signe'}
                  </span>
                  <Icone nom="fleche" className="tuile__fleche" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="titre-expressions">
        <h2 id="titre-expressions">Expressions</h2>
        <p>Des phrases courtes dont les vidéos se lisent à la suite.</p>
        <ul className="grille grille--signes">
          {getExpressions().map((e) => (
            <li key={e.nom}>
              <Link to={`/expression/${e.nom}`} className="tuile tuile--apercu">
                <VignetteVideo url={e.signes[0]?.videos[0]?.url} />
                <span className="tuile__titre">{e.phrase}</span>{' '}
                <span className="tuile__detail">
                  {e.signes.length} {e.signes.length > 1 ? 'signes' : 'signe'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="section__suite">
          <Link to="/expressions" className="bouton">
            Voir les expressions
            <Icone nom="fleche" />
          </Link>
        </p>
      </section>
    </>
  );
}
