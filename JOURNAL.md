# Journal de développement

Une entrée par session de travail : décisions prises et problèmes rencontrés.

## 04/12/2026 – Cahier des charges et chaîne IDM

- Cahier des charges restructuré selon le modèle imposé (sections 1 à 10, spécifications techniques 3.1 à 3.14).
- Chaîne IDM spécifiée de bout en bout : métamodèle `signaconnect.ecore` (7 classes, 1 énumération), 6 contraintes OCL, grammaire Xtext, transformation ATL vers `appcatalog.ecore`, gabarit Acceleo.
- Décision : le catalogue est embarqué dans l'application sous forme de module JavaScript généré, plutôt que chargé depuis un fichier JSON. Il n'y a ainsi aucun appel réseau pour le catalogue.
- Décision : la fonction de recherche vit dans la zone protégée du fichier généré, pour rester dans le même module que les données.
- Vérification hors Eclipse : métamodèles et modèle exemple chargés avec PyEcore, contraintes OCL et transformation simulées en Python, `node --check` sur le JavaScript produit.

## 05/12/2026 – Génération de l'application

- Projet créé avec React, Vite et React Router ; tests avec Vitest et React Testing Library ; contrôle de style avec ESLint et Prettier.
- Décision : `HashRouter` plutôt que `BrowserRouter`, pour fonctionner sur un hébergement statique sans règle de redirection.
- Décision : `base: './'` dans Vite, pour pouvoir publier le site dans un sous-dossier.
- Exigences Must F-01 à F-08 réalisées, ainsi que les exigences secondaires F-09 (favoris) et F-10 (quiz). F-11 (historique) et F-12 (hors ligne) ne sont pas développées.
- Problème rencontré : les cartes de catégories étaient lues « salutations2 signes » par les technologies d'assistance, faute d'espace entre deux éléments. Corrigé dans les composants, et couvert par les tests.
- Trois clips de test générés avec ffmpeg pour vérifier le lecteur et la lecture séquentielle. Ils ne montrent pas de vrais signes et doivent être remplacés par des vidéos sous licence.
- Contrôles passés : 35 tests, ESLint, `node --check`, `npm run check:videos`, build de production. Application lancée dans Chromium (bureau 1280 px et téléphone 390 px) : vidéo chargée, aucun défilement horizontal, aucune erreur dans la console.
- Reste à faire : exécuter la chaîne IDM dans Eclipse, remplacer les clips de test par de vraies vidéos licenciées, publier le build.
- Problème rencontré au premier lancement sous Windows : l'archive contenait un `package-lock.json` créé sous Linux, sans les composants natifs Windows de Vite (erreur « Cannot find native binding »). Le fichier a été retiré de l'archive ; `npm install` le recrée pour chaque système.
