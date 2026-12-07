import { Link, useParams } from 'react-router-dom';
import CarteSigne from '../composants/CarteSigne.jsx';
import EtatVide from '../composants/EtatVide.jsx';
import { Icone, MotifCategorie } from '../composants/Illustrations.jsx';
import { getCategories, getSignesParCategorie, libelle } from '../services/catalogueService.js';

export default function Catalogue() {
  const { categorie } = useParams();
  const categories = getCategories();

  if (categorie && !categories.some((c) => c.nom === categorie)) {
    return (
      <EtatVide
        titre="Catégorie introuvable"
        lien={{ vers: '/catalogue', texte: 'Revenir au catalogue' }}
      />
    );
  }

  const signes = categorie ? getSignesParCategorie(categorie) : [];

  return (
    <>
      <h1>{categorie ? libelle(categorie) : 'Catalogue'}</h1>
      <nav className="filtres" aria-label="Catégories">
        <ul>
          {categories.map((c) => (
            <li key={c.nom}>
              <Link
                to={`/catalogue/${c.nom}`}
                aria-current={c.nom === categorie ? 'page' : undefined}
              >
                {libelle(c.nom)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {!categorie && <p>Choisissez une catégorie pour voir ses signes.</p>}

      {!categorie && (
        <ul className="grille grille--categories">
          {categories.map((c, i) => (
            <li key={c.nom}>
              <Link to={`/catalogue/${c.nom}`} className={`tuile tuile--v${i % 4}`}>
                <MotifCategorie indice={i} />
                <span className="tuile__titre">{libelle(c.nom)}</span>
                <Icone nom="fleche" className="tuile__fleche" />
              </Link>
            </li>
          ))}
        </ul>
      )}

      {categorie && signes.length === 0 && (
        <EtatVide titre="Aucun signe dans cette catégorie pour le moment" />
      )}

      {signes.length > 0 && (
        <ul className="grille grille--signes">
          {signes.map((s) => (
            <CarteSigne key={s.nom} signe={s} />
          ))}
        </ul>
      )}
    </>
  );
}
