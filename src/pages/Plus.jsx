import { Link } from 'react-router-dom';
import { Icone } from '../composants/Illustrations.jsx';

export default function Plus() {
  return (
    <>
      <h1>Plus</h1>
      <ul className="liste-liens liste-liens--grande">
        <li>
          <Link to="/expressions">Expressions<Icone nom="fleche" /></Link>
        </li>
        <li>
          <Link to="/quiz">Quiz<Icone nom="fleche" /></Link>
        </li>
        <li>
          <Link to="/parametres">Paramètres<Icone nom="fleche" /></Link>
        </li>
      </ul>
    </>
  );
}
