import { Link, Outlet } from 'react-router-dom';
import BarreNavigation from './BarreNavigation.jsx';
import { Logo } from './Illustrations.jsx';

export default function MiseEnPage() {
  return (
    <div className="application">
      <a className="lien-evitement" href="#contenu">
        Aller au contenu
      </a>
      <header className="entete">
        <Link to="/" className="entete__titre">
          <Logo className="entete__logo" />
          <span>
            Signa<span className="entete__accent">Connect</span>
          </span>
        </Link>
        <BarreNavigation />
        <p className="entete__devise" aria-hidden="true">
          Communiquer sans limites
        </p>
      </header>
      <main id="contenu" className="contenu" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
