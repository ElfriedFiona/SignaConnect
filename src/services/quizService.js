export const NB_SIGNES_MIN_QUIZ = 4;
export const NB_QUESTIONS_MAX = 5;

function melanger(liste, hasard) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = Math.floor(hasard() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

export function quizPossible(signes) {
  return signes.length >= NB_SIGNES_MIN_QUIZ;
}

/**
 * Prépare un quiz : pour chaque signe tiré, une vidéo et quatre propositions de mots
 * (le bon mot et trois autres de la même liste). `hasard` est injectable pour les tests.
 */
export function genererQuiz(signes, hasard = Math.random) {
  if (!quizPossible(signes)) return [];
  const tires = melanger(signes, hasard).slice(0, NB_QUESTIONS_MAX);
  return tires.map((signe) => {
    const autres = melanger(
      signes.filter((s) => s.nom !== signe.nom),
      hasard
    ).slice(0, 3);
    const options = melanger([signe, ...autres], hasard).map((s) => s.motFrancais);
    return { signe, options, bonneReponse: signe.motFrancais };
  });
}
