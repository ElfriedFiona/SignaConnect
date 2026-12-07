import { useState } from 'react';
import EtatVide from '../composants/EtatVide.jsx';
import LecteurVideo from '../composants/LecteurVideo.jsx';
import { getCategories, getSignesParCategorie, libelle } from '../services/catalogueService.js';
import { genererQuiz, NB_SIGNES_MIN_QUIZ, quizPossible } from '../services/quizService.js';

export default function Quiz() {
  const categories = getCategories();
  const [questions, setQuestions] = useState(null);
  const [numero, setNumero] = useState(0);
  const [choix, setChoix] = useState(null);
  const [score, setScore] = useState(0);

  const disponibles = categories.filter((c) => quizPossible(getSignesParCategorie(c.nom)));

  function demarrer(nomCategorie) {
    setQuestions(genererQuiz(getSignesParCategorie(nomCategorie)));
    setNumero(0);
    setChoix(null);
    setScore(0);
  }

  if (!questions) {
    return (
      <>
        <h1>Quiz</h1>
        {disponibles.length === 0 ? (
          <EtatVide
            titre="Le quiz n'est pas encore disponible"
            texte={`Il faut au moins ${NB_SIGNES_MIN_QUIZ} signes dans une catégorie pour le proposer.`}
          />
        ) : (
          <>
            <p>Regardez la vidéo, puis choisissez le bon mot. Quelle catégorie ?</p>
            <ul className="grille grille--categories">
              {categories.map((c) => {
                const possible = quizPossible(getSignesParCategorie(c.nom));
                return (
                  <li key={c.nom}>
                    <button
                      type="button"
                      className="tuile tuile--bouton"
                      disabled={!possible}
                      onClick={() => demarrer(c.nom)}
                    >
                      <span className="tuile__titre">{libelle(c.nom)}</span>
                      <span className="tuile__detail">
                        {possible ? 'Commencer' : `Moins de ${NB_SIGNES_MIN_QUIZ} signes`}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </>
    );
  }

  if (numero >= questions.length) {
    return (
      <>
        <h1>Quiz terminé</h1>
        <p className="score">
          Score : {score} sur {questions.length}
        </p>
        <button type="button" className="bouton" onClick={() => setQuestions(null)}>
          Refaire un quiz
        </button>
      </>
    );
  }

  const question = questions[numero];
  const repondu = choix !== null;

  function repondre(option) {
    if (repondu) return;
    setChoix(option);
    if (option === question.bonneReponse) setScore((s) => s + 1);
  }

  return (
    <>
      <h1>Quiz</h1>
      <p>
        Question {numero + 1} sur {questions.length}
      </p>
      <progress
        value={numero + (repondu ? 1 : 0)}
        max={questions.length}
        aria-label="Progression"
      />
      <LecteurVideo url={question.signe.videos[0]?.url} titre="signe à deviner" />
      <ul className="options">
        {question.options.map((option) => {
          let etat = '';
          if (repondu && option === question.bonneReponse) etat = 'option--juste';
          else if (repondu && option === choix) etat = 'option--fausse';
          return (
            <li key={option}>
              <button
                type="button"
                className={`bouton bouton--option ${etat}`}
                onClick={() => repondre(option)}
                aria-pressed={choix === option}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
      {repondu && (
        <p role="status">
          {choix === question.bonneReponse
            ? 'Bonne réponse.'
            : `Ce n'est pas ça : la réponse était « ${question.bonneReponse} ».`}
        </p>
      )}
      {repondu && (
        <button
          type="button"
          className="bouton"
          onClick={() => {
            setNumero((n) => n + 1);
            setChoix(null);
          }}
        >
          {numero + 1 < questions.length ? 'Question suivante' : 'Voir le score'}
        </button>
      )}
    </>
  );
}
