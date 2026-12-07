import { Route, Routes } from 'react-router-dom';
import MiseEnPage from './composants/MiseEnPage.jsx';
import Accueil from './pages/Accueil.jsx';
import Catalogue from './pages/Catalogue.jsx';
import Recherche from './pages/Recherche.jsx';
import FicheSigne from './pages/FicheSigne.jsx';
import Expressions from './pages/Expressions.jsx';
import DetailExpression from './pages/DetailExpression.jsx';
import Favoris from './pages/Favoris.jsx';
import Quiz from './pages/Quiz.jsx';
import Parametres from './pages/Parametres.jsx';
import Plus from './pages/Plus.jsx';
import Introuvable from './pages/Introuvable.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<MiseEnPage />}>
        <Route path="/" element={<Accueil />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/catalogue/:categorie" element={<Catalogue />} />
        <Route path="/recherche" element={<Recherche />} />
        <Route path="/signe/:nom" element={<FicheSigne />} />
        <Route path="/expressions" element={<Expressions />} />
        <Route path="/expression/:nom" element={<DetailExpression />} />
        <Route path="/favoris" element={<Favoris />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/parametres" element={<Parametres />} />
        <Route path="/plus" element={<Plus />} />
        <Route path="*" element={<Introuvable />} />
      </Route>
    </Routes>
  );
}
