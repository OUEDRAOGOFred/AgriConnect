# AgriConnect

AgriConnect est une application mobile Expo / React Native dédiée au suivi agricole, à la marketplace, au forum et à la messagerie. Le projet a été conçu avec une interface sobre, lisible et responsive, adaptée au mobile et au web.

## Fonctionnalités

- Authentification utilisateur avec écrans de connexion et d'inscription
- Accueil avec présentation de l'application et accès rapide aux sections principales
- Suivi du troupeau avec ajout et consultation des animaux
- Marketplace pour créer, consulter et acheter des annonces
- Forum pour créer et lire des sujets de discussion
- Messagerie et chat en temps réel
- Navigation par onglets et navigation empilée pour les écrans de détail
- Design global centralisé via un thème partagé

## Stack technique

- Expo SDK 56
- React Native 0.85
- React 19
- TypeScript
- React Navigation
- Redux Toolkit
- Redux Persist
- Axios
- Socket.IO client
- react-native-svg

## Structure du projet

- `App.tsx` : point d'entrée de l'application
- `index.ts` : bootstrap Expo
- `src/navigation/` : navigation principale et types
- `src/screens/` : écrans de l'application
- `src/components/` : composants UI réutilisables
- `src/services/` : client API et socket
- `src/store/` : Redux et slices
- `src/utils/theme.ts` : thème global
- `assets/` : icônes et splash screen

## Installation

```bash
git clone https://github.com/OUEDRAOGOFred/AgriConnect.git
cd AgriConnect
npm install
```

## Lancement

```bash
npm start
```

Commandes utiles :

```bash
npm run web
npm run android
npm run ios
```

## Utilisation sur un autre dossier ou une autre machine

Oui, tu peux cloner le dépôt dans un autre dossier et le lancer normalement. Il faut simplement :

1. Installer Node.js et npm
2. Cloner le projet
3. Exécuter `npm install`
4. Démarrer avec `npm start`

Si le code dépend d'une API distante, il faut que le backend soit accessible depuis la nouvelle machine ou que les URL de service soient ajustées dans `src/services/api.ts`.

## Notes d'interface

L'interface utilise un style plus sobre et plus professionnel, avec un fond décoratif discret, des cartes cohérentes, une barre d'onglets flottante et une page d'accueil plus informative.

## Écrans principaux

- Connexion
- Inscription
- Accueil
- Forum
- Marketplace
- Suivi troupeau
- Messagerie
- Détails et formulaires de création

## Remarques

- Le projet est configuré pour fonctionner avec Expo.
- Le dossier `node_modules` n'est pas versionné et doit être réinstallé après clonage.
- Le dépôt GitHub utilisé pour ce projet est `https://github.com/OUEDRAOGOFred/AgriConnect`.
