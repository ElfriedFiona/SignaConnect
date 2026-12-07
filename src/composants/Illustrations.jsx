// Éléments purement décoratifs : tous masqués aux lecteurs d'écran.
const P = { 'aria-hidden': true, focusable: 'false' };

/** Les deux mains du logo SignaConnect (image fournie, fond transparent). */
export function MainsLogo({ className }) {
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}logo-mains.png`}
      alt=""
      aria-hidden="true"
      draggable="false"
    />
  );
}

export function Logo({ className }) {
  return <MainsLogo className={className} />;
}

const ICONES = {
  accueil: <path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  catalogue: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
    </>
  ),
  recherche: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16.5 16.5 21 21" />
    </>
  ),
  favoris: <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />,
  plus: (
    <>
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </>
  ),
  fleche: <path d="M5 12h14M13 6l6 6-6 6" />,
  lecture: <path d="M8 5l11 7-11 7z" />
};

export function Icone({ nom, className }) {
  return (
    <svg
      {...P}
      className={`icone ${className ?? ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONES[nom]}
    </svg>
  );
}

/** Motif décoratif d'une carte de catégorie, choisi selon sa position. */
export function MotifCategorie({ indice }) {
  const i = indice % 4;
  if (i === 0) return <MainsLogo className="tuile__motif tuile__motif--mains" />;
  return (
    <svg {...P} className="tuile__motif" viewBox="0 0 120 120" fill="currentColor">
      {i === 1 && (
        <>
          <circle cx="35" cy="30" r="11" /><rect x="22" y="44" width="26" height="62" rx="12" />
          <circle cx="85" cy="38" r="10" /><rect x="73" y="51" width="24" height="55" rx="11" />
          <circle cx="60" cy="62" r="8" /><rect x="51" y="73" width="18" height="33" rx="9" />
        </>
      )}
      {i === 2 && (
        <path d="M20 22h80a10 10 0 0 1 10 10v44a10 10 0 0 1-10 10H55l-24 18V86H20a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10z" />
      )}
      {i === 3 && (
        <>
          <circle cx="60" cy="60" r="22" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <rect key={a} x="57" y="8" width="6" height="18" rx="3" transform={`rotate(${a} 60 60)`} />
          ))}
        </>
      )}
    </svg>
  );
}
