import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

function afficher(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );
}

describe('Accueil et catalogue (F-01)', () => {
  it('affiche les catégories avec leur nombre de signes', () => {
    afficher('/');
    expect(screen.getByRole('heading', { name: /trouvez un signe/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /salutations 3 signes/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /famille 6 signes/i })).toBeInTheDocument();
  });

  it("ouvre une catégorie puis la fiche d'un signe en deux interactions", async () => {
    const user = userEvent.setup();
    afficher('/');
    await user.click(screen.getByRole('link', { name: /salutations/i }));
    await user.click(screen.getByRole('link', { name: /bonjour/i }));
    expect(screen.getByRole('heading', { name: 'bonjour' })).toBeInTheDocument();
  });

  it('indique une catégorie introuvable', () => {
    afficher('/catalogue/inexistante');
    expect(screen.getByText(/catégorie introuvable/i)).toBeInTheDocument();
  });
});

describe("Fiche d'un signe (F-03, F-04, F-08)", () => {
  it('affiche la mention « non validé », la licence et la vidéo', () => {
    afficher('/signe/bonjour');
    expect(screen.getAllByText(/non validé/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/licence : licence_exemple/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/vidéo du signe « bonjour »/i)).toBeInTheDocument();
  });

  it('affiche « Vidéo indisponible » quand la vidéo ne se charge pas, sans perdre la fiche', () => {
    afficher('/signe/bonjour');
    fireEvent.error(screen.getByLabelText(/vidéo du signe « bonjour »/i));
    expect(screen.getByText(/vidéo indisponible pour le moment/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'bonjour' })).toBeInTheDocument();
  });

  it('propose les expressions qui contiennent le signe', () => {
    afficher('/signe/merci');
    expect(screen.getByRole('link', { name: 'bonjour merci' })).toBeInTheDocument();
  });

  it('affiche « Signe introuvable » pour un signe inconnu', () => {
    afficher('/signe/inconnu');
    expect(screen.getByText(/signe introuvable/i)).toBeInTheDocument();
  });
});

describe('Recherche (F-02)', () => {
  it('invite à saisir un mot quand le champ est vide', () => {
    afficher('/recherche');
    expect(screen.getByText(/tapez un mot français/i)).toBeInTheDocument();
  });

  it('trouve un signe sans tenir compte de la casse ni des accents', async () => {
    const user = userEvent.setup();
    afficher('/recherche');
    await user.type(screen.getByRole('searchbox'), 'MAMÀN');
    expect(screen.getByRole('link', { name: /maman/i })).toBeInTheDocument();
  });

  it('affiche « Aucun signe trouvé » avec un lien vers le catalogue', async () => {
    const user = userEvent.setup();
    afficher('/recherche');
    await user.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByText(/aucun signe trouvé pour ce mot/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /parcourir le catalogue/i })).toBeInTheDocument();
  });
});

describe('Expressions (F-05, F-06)', () => {
  it('liste les expressions avec leur nombre de signes', () => {
    afficher('/expressions');
    expect(screen.getByRole('link', { name: /bonjour merci 2 signes/i })).toBeInTheDocument();
  });

  it("lit les signes à la suite, dans l'ordre", async () => {
    const user = userEvent.setup();
    afficher('/expression/salut');
    await user.click(screen.getByRole('button', { name: 'Lire' }));
    expect(screen.getByText(/signe 1 sur 2/i)).toBeInTheDocument();
    fireEvent.ended(screen.getByLabelText(/vidéo du signe « bonjour »/i));
    expect(screen.getByText(/signe 2 sur 2/i)).toBeInTheDocument();
    fireEvent.ended(screen.getByLabelText(/vidéo du signe « merci »/i));
    expect(screen.getByText(/séquence terminée/i)).toBeInTheDocument();
  });

  it('signale une vidéo manquante et passe au signe suivant', async () => {
    const user = userEvent.setup();
    afficher('/expression/salut');
    await user.click(screen.getByRole('button', { name: 'Lire' }));
    fireEvent.error(screen.getByLabelText(/vidéo du signe « bonjour »/i));
    expect(screen.getByText(/signe 2 sur 2/i)).toBeInTheDocument();
    expect(screen.getByText(/vidéo indisponible pour : bonjour/i)).toBeInTheDocument();
  });
});

describe('Favoris (F-09)', () => {
  it('ajoute un favori depuis la fiche et le retrouve dans la liste', async () => {
    const user = userEvent.setup();
    const { unmount } = afficher('/signe/bonjour');
    await user.click(screen.getByRole('button', { name: /ajouter aux favoris/i }));
    expect(screen.getByRole('button', { name: /retirer des favoris/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    unmount();
    afficher('/favoris');
    expect(screen.getByRole('link', { name: /bonjour/i })).toBeInTheDocument();
  });

  it("affiche l'état vide quand il n'y a aucun favori", () => {
    afficher('/favoris');
    expect(screen.getByText(/vous n'avez pas encore de favoris/i)).toBeInTheDocument();
  });

  it('efface les favoris depuis les paramètres, après confirmation', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem('signaconnect.favoris', JSON.stringify(['bonjour']));
    afficher('/parametres');
    await user.click(screen.getByRole('button', { name: /effacer mes favoris/i }));
    const dialogue = screen.getByRole('alertdialog');
    await user.click(within(dialogue).getByRole('button', { name: 'Effacer' }));
    expect(window.localStorage.getItem('signaconnect.favoris')).toBe('[]');
  });
});

describe('Quiz (F-10)', () => {
  it("propose les catégories d'au moins quatre signes et désactive les autres", () => {
    afficher('/quiz');
    expect(screen.getByRole('button', { name: /famille.*commencer/i })).toBeEnabled();
    expect(screen.getByRole('button', { name: /salutations.*moins de 4 signes/i })).toBeDisabled();
  });

  it('lance un quiz de cinq questions avec quatre propositions', async () => {
    const user = userEvent.setup();
    afficher('/quiz');
    await user.click(screen.getByRole('button', { name: /famille.*commencer/i }));
    expect(screen.getByText(/question 1 sur 5/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(4);
  });
});

describe('Navigation et transversal', () => {
  it('propose le menu Plus avec expressions, quiz et paramètres', async () => {
    const user = userEvent.setup();
    afficher('/');
    await user.click(screen.getByRole('link', { name: 'Plus' }));
    expect(screen.getByRole('link', { name: 'Quiz' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Paramètres' })).toBeInTheDocument();
  });

  it('affiche « Page introuvable » pour une adresse inconnue', () => {
    afficher('/n-importe-quoi');
    expect(screen.getByText(/page introuvable/i)).toBeInTheDocument();
  });

  it('mentionne la protection des données dans les paramètres', () => {
    afficher('/parametres');
    expect(screen.getByText(/aucune donnée n'est collectée/i)).toBeInTheDocument();
  });
});
