import { NavLink } from 'react-router-dom';
import { Icone } from './Illustrations.jsx';

const ENTREES = [
  { vers: '/', libelle: 'Accueil', icone: 'accueil', fin: true },
  { vers: '/catalogue', libelle: 'Catalogue', icone: 'catalogue' },
  { vers: '/recherche', libelle: 'Recherche', icone: 'recherche' },
  { vers: '/favoris', libelle: 'Favoris', icone: 'favoris' },
  { vers: '/plus', libelle: 'Plus', icone: 'plus' }
];

export default function BarreNavigation() {
  return (
    <nav className="navigation" aria-label="Navigation principale">
      <ul>
        {ENTREES.map((e) => (
          <li key={e.vers}>
            <NavLink to={e.vers} end={e.fin}>
              <span className="navigation__icone">
                <Icone nom={e.icone} />
              </span>
              {e.libelle}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
