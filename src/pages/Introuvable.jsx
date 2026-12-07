import EtatVide from '../composants/EtatVide.jsx';

export default function Introuvable() {
  return (
    <EtatVide
      titre="Page introuvable"
      texte="Cette adresse ne correspond à aucun écran de l'application."
      lien={{ vers: '/', texte: "Revenir à l'accueil" }}
    />
  );
}
