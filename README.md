# SignaConnect

Application web d'apprentissage de la langue des signes française (LSF) : un catalogue de signes classés par catégorie, une recherche par mot français, des fiches avec vidéo et des expressions dont les vidéos se lisent à la suite. Projet académique individuel (EC Ingénierie des Modèles).

Le catalogue de l'application n'est pas écrit à la main : il est produit par une chaîne d'ingénierie dirigée par les modèles (Ecore et OCL, Xtext, ATL, Acceleo) qui génère `src/data/catalogue.generated.js`.

## Prérequis

- Node.js 20.19 ou plus récent (testé avec Node 22), avec npm
- Pour régénérer le catalogue uniquement : Eclipse Modeling Tools avec les plug-ins EMF, OCL, Xtext, ATL et Acceleo

## Installation et lancement

```bash
npm install
npm run dev        # serveur de développement, adresse affichée dans le terminal
```

Le dépôt ne contient pas de `package-lock.json` : il est créé par `npm install` sur votre machine, ce qui installe les composants natifs adaptés à votre système (Windows, macOS ou Linux). En cas d'erreur « Cannot find native binding », supprimer `node_modules` et `package-lock.json`, puis relancer `npm install`.

## Commandes

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance l'application en développement |
| `npm test` | Exécute les tests (Vitest et React Testing Library) |
| `npm run lint` | Vérifie le style du code (ESLint) |
| `npm run format` | Met en forme le code (Prettier) |
| `npm run check:catalogue` | Vérifie la syntaxe du catalogue généré (`node --check`, test T09) |
| `npm run check:videos` | Vérifie que chaque vidéo du catalogue existe dans `public/videos` (test T12) |
| `npm run build` | Construit la version de production dans `dist/` |
| `npm run preview` | Sert la version construite pour la recette |
| `npm run verifier` | Enchaîne tous les contrôles avant une livraison |

## Structure du dépôt

```
public/videos/        vidéos MP4 référencées par le catalogue
src/data/             catalogue.generated.js (produit par la chaîne IDM, ne pas modifier hors zone protégée)
src/services/         CatalogueService, RechercheService, FavorisService, QuizService
src/composants/       LecteurVideo, CarteSigne, BarreRecherche, MentionNonValide, navigation
src/pages/            une page par écran
src/tests/            tests unitaires et d'intégration
idm/                  sources de la chaîne IDM (voir ci-dessous)
scripts/              contrôle des vidéos
JOURNAL.md            journal de développement
```

Règle d'architecture : les pages passent toujours par les services. Elles n'importent jamais `catalogue.generated.js` ni `localStorage` directement.

## Écrans

Accueil `/`, catalogue `/catalogue` et `/catalogue/:categorie`, recherche `/recherche`, fiche d'un signe `/signe/:nom`, expressions `/expressions`, lecture d'une expression `/expression/:nom`, favoris `/favoris`, quiz `/quiz`, paramètres `/parametres`, menu Plus `/plus`.

L'application utilise des adresses à base de `#` (par exemple `/#/signe/bonjour`) : elle fonctionne ainsi sur n'importe quel hébergement statique, sans réglage du serveur.

## Chaîne IDM : régénérer le catalogue

Le dossier `idm/` contient les sources de la chaîne, dans l'ordre d'exécution.

| Étape | Dossier | Fichiers | Résultat |
|---|---|---|---|
| Métamodèle et contraintes | `idm/model` | `signaconnect.ecore`, `contraintes.ocl`, `exemple_catalogue.xmi` | Modèle du catalogue validé |
| Langage textuel | `idm/dsl` | `SignaConnect.xtext`, `exemple_catalogue.sc` | Catalogue écrit en texte |
| Transformation | `idm/atl` | `SignaConnect2App.atl`, `appcatalog.ecore`, `catalogue_app.xmi` | Modèle adapté à l'application |
| Génération | `idm/acceleo` | `generateCatalogue.mtl` | `catalogue.generated.js` |

Procédure dans Eclipse Modeling Tools :

1. Créer un projet `signaconnect.model`, y placer `signaconnect.ecore` dans le dossier `model`, créer le `.genmodel` et exécuter Generate Model Code. Ouvrir `exemple_catalogue.xmi` avec l'éditeur réflexif EMF et lancer Validate.
2. Charger `contraintes.ocl` (Complete OCL) et relancer Validate.
3. Créer un projet Xtext `fr.signaconnect.dsl` (extension `sc`), remplacer la grammaire par `SignaConnect.xtext`, exécuter Generate Xtext Artifacts, puis ouvrir le catalogue `.sc` dans une application Eclipse de test.
4. Créer un projet ATL, y placer `appcatalog.ecore` et `SignaConnect2App.atl`. Dans la configuration d'exécution, choisir les deux métamodèles, le modèle source et le chemin du modèle cible `catalogue_app.xmi`.
5. Créer un projet Acceleo, y placer `generateCatalogue.mtl`, l'exécuter avec `catalogue_app.xmi` en entrée et `src/data` du projet web en sortie.
6. Dans le projet web : `npm run check:catalogue`, `npm run check:videos`, puis `npm test`.

Pour ajouter un signe : écrire un bloc `signe … video …` dans le fichier `.sc`, puis refaire les étapes 3 à 6. La fonction de recherche vit dans la zone protégée `fonctionsManuelles` du fichier généré et est conservée à chaque génération.

Contrainte sur les textes : pas de guillemet droit ni de barre oblique inverse, car le générateur les recopie tels quels entre guillemets.

## Données personnelles

Aucune donnée n'est collectée. Les favoris sont stockés dans le `localStorage` du navigateur, sur l'appareil du visiteur uniquement, et se résument à une liste de noms de signes.

## Limites de la version 1.0

- Le contenu linguistique n'est pas validé : tous les signes portent la mention « non validé ».
- Le catalogue contient 13 signes en 3 catégories (salutations, famille, vie quotidienne) et 1 expression. Le quiz est proposé pour une catégorie d'au moins 4 signes (famille, vie quotidienne). Les vidéos sont dans `public/videos` ; la source du catalogue est `idm/dsl/exemple_catalogue.sc`.
- Pas de mode hors ligne ni d'historique des consultations (exigences F-12 et F-11, hors de cette version).

