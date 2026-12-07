import CarteSigne from '../composants/CarteSigne.jsx';
import EtatVide from '../composants/EtatVide.jsx';
import { getSigne } from '../services/catalogueService.js';
import { useFavoris } from '../services/useFavoris.js';

export default function Favoris() {
  const favoris = useFavoris();
  // Un favori dont le signe n'existe plus dans le catalogue est ignoré.
  const signes = favoris.noms.map((n) => getSigne(n)).filter(Boolean);

  return (
    <>
      <h1>Favoris</h1>
      {!favoris.disponible && (
        <p className="alerte" role="status">
          Les favoris sont désactivés : votre navigateur bloque le stockage local.
        </p>
      )}
      {signes.length === 0 ? (
        <EtatVide
          titre="Vous n'avez pas encore de favoris."
          texte="Ajoutez un signe depuis sa fiche."
          lien={{ vers: '/catalogue', texte: 'Parcourir le catalogue' }}
        />
      ) : (
        <ul className="grille grille--signes">
          {signes.map((s) => (
            <CarteSigne
              key={s.nom}
              signe={s}
              action={
                <button
                  type="button"
                  className="bouton bouton--discret"
                  onClick={() => favoris.retirer(s.nom)}
                >
                  Retirer
                </button>
              }
            />
          ))}
        </ul>
      )}
    </>
  );
}
