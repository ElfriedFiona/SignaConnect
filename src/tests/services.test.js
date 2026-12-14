import { describe, expect, it } from 'vitest';
import * as catalogue from '../services/catalogueService.js';
import { rechercher } from '../services/rechercheService.js';
import * as favoris from '../services/favorisService.js';
import { genererQuiz, quizPossible } from '../services/quizService.js';

describe('CatalogueService', () => {
  it('donne la langue et les catégories triées par ordre', () => {
    expect(catalogue.getLangue()).toEqual({ code: 'lsf', nom: 'Langue des signes française' });
    expect(catalogue.getCategories().map((c) => c.nom)).toEqual([
      'salutations',
      'famille',
      'vie_quotidienne'
    ]);
  });

  it("liste les signes d'une catégorie", () => {
    expect(catalogue.getSignesParCategorie('salutations').map((s) => s.nom)).toEqual([
      'bonjour',
      'merci',
      'non_merci'
    ]);
    expect(catalogue.getSignesParCategorie('famille').map((s) => s.nom)).toEqual([
      'maman',
      'papa',
      'soeur',
      'frere',
      'cousin',
      'famille'
    ]);
    expect(catalogue.getSignesParCategorie('vie_quotidienne')).toHaveLength(4);
  });

  it('renvoie null pour un signe ou une expression inconnus', () => {
    expect(catalogue.getSigne('inconnu')).toBeNull();
    expect(catalogue.getExpression('inconnue')).toBeNull();
  });

  it('marque « non validé » un signe dont la vidéo est NON_VALIDE (RG06)', () => {
    const signe = catalogue.getSigne('bonjour');
    expect(signe.nonValide).toBe(true);
    expect(signe.videos[0].url).toBe('bonjour.webm');
  });

  it("range les signes d'une expression dans l'ordre défini (RG04)", () => {
    const expression = catalogue.getExpression('salut');
    expect(expression.phrase).toBe('bonjour merci');
    expect(expression.signes.map((s) => s.nom)).toEqual(['bonjour', 'merci']);
  });

  it('retrouve les expressions qui contiennent un signe', () => {
    expect(catalogue.getExpressionsContenant('merci').map((e) => e.nom)).toEqual(['salut']);
    expect(catalogue.getExpressionsContenant('maman')).toEqual([]);
  });
});

describe('RechercheService (F-02)', () => {
  it('ignore la casse', () => {
    expect(rechercher('BONJOUR').map((s) => s.nom)).toEqual(['bonjour']);
  });

  it('trouve « sœur » en tapant soeur (ligature œ)', () => {
    expect(rechercher('soeur').map((s) => s.nom)).toEqual(['soeur']);
  });

  it('ignore les accents', () => {
    expect(rechercher('mamàn').map((s) => s.nom)).toEqual(['maman']);
  });

  it('accepte un début de mot', () => {
    expect(rechercher('bon').map((s) => s.nom)).toEqual(['bonjour']);
  });

  it('ne lance rien pour un champ vide', () => {
    expect(rechercher('')).toEqual([]);
    expect(rechercher('   ')).toEqual([]);
  });

  it('renvoie une liste vide quand rien ne correspond', () => {
    expect(rechercher('zzz')).toEqual([]);
  });
});

describe('FavorisService (F-09)', () => {
  it('ajoute, retire et vide les favoris', () => {
    expect(favoris.lister()).toEqual([]);
    favoris.ajouter('bonjour');
    favoris.ajouter('bonjour');
    favoris.ajouter('merci');
    expect(favoris.lister()).toEqual(['bonjour', 'merci']);
    expect(favoris.estFavori('merci')).toBe(true);
    favoris.retirer('bonjour');
    expect(favoris.lister()).toEqual(['merci']);
    favoris.vider();
    expect(favoris.lister()).toEqual([]);
  });

  it('ignore un contenu de stockage invalide', () => {
    window.localStorage.setItem(favoris.CLE_FAVORIS, '{pas du json');
    expect(favoris.lister()).toEqual([]);
  });
});

describe('QuizService (F-10)', () => {
  const signes = ['a', 'b', 'c', 'd', 'e', 'f'].map((n) => ({ nom: n, motFrancais: `mot-${n}` }));

  it("n'est possible qu'avec au moins quatre signes", () => {
    expect(quizPossible(signes.slice(0, 3))).toBe(false);
    expect(quizPossible(signes.slice(0, 4))).toBe(true);
    expect(genererQuiz(signes.slice(0, 3))).toEqual([]);
  });

  it('propose quatre mots dont le bon, sans doublon', () => {
    const quiz = genererQuiz(signes, () => 0.3);
    expect(quiz.length).toBe(5);
    for (const question of quiz) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.options).toContain(question.bonneReponse);
    }
  });
});
