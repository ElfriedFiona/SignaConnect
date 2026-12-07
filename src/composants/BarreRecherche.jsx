import { useId } from 'react';
import { Icone } from './Illustrations.jsx';

/** Champ de recherche avec bouton d'effacement. `onSoumettre` est appelé à la validation. */
export default function BarreRecherche({ valeur, onChange, onSoumettre }) {
  const id = useId();
  return (
    <form
      className="barre-recherche"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSoumettre) onSoumettre(valeur);
      }}
    >
      <label htmlFor={id} className="visuellement-cache">
        Rechercher un signe par mot français
      </label>
      <Icone nom="recherche" className="barre-recherche__loupe" />
      <input
        id={id}
        type="search"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Un mot français, par exemple bonjour"
        autoComplete="off"
      />
      {valeur && (
        <button type="button" className="bouton bouton--discret" onClick={() => onChange('')}>
          Effacer
        </button>
      )}
      <button type="submit" className="bouton">
        Rechercher
        <Icone nom="fleche" />
      </button>
    </form>
  );
}
