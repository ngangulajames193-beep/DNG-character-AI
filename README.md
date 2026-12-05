# DNG CHARACTER AI — V3

## Ce que contient cette version
- Pages séparées : accueil, personnages, villes, monde complet, projets, à propos, contact, connexion et inscription.
- Character Lab : aperçu de personnage stylisé, options de catégorie, teint, coiffure, tenue et accessoires, import local d'image de référence.
- City Builder : aperçu de ville isométrique procédural 2D, styles petite ville / métropole / île / futuriste, routes, quartiers, arbres, commerces, tours et eau.
- Sauvegarde des fiches dans le navigateur (localStorage).
- Export JSON des configurations personnage, ville et monde.
- Préparation de structure pour hébergement Node.js/Express sur Render.

## Lancer sur Windows
1. Installer Node.js LTS depuis https://nodejs.org/
2. Extraire le ZIP.
3. Ouvrir le dossier du projet dans VS Code.
4. Ouvrir Terminal > Nouveau terminal.
5. Exécuter `npm install`
6. Exécuter `npm start`
7. Ouvrir http://localhost:3000

## Important — limites honnêtes
Cette V3 est un prototype interactif de configuration et d'aperçu 2D. Elle ne génère pas encore de vrais maillages 3D, ne reconstruit pas une ville 3D à partir d'une photo et ne produit pas de fichiers FBX/GLB/OBJ. Les exports JSON sont des configurations, pas des modèles 3D.
Pour activer la génération réelle, il faudra connecter un fournisseur d'images et un fournisseur de génération 3D depuis le backend, protéger les clés API dans des variables d'environnement, ajouter une base de données et un stockage, puis développer les convertisseurs/validateurs d'assets pour Unity et Godot.
Les pages d'inscription et connexion sont des démonstrations, pas un système de comptes réels.
