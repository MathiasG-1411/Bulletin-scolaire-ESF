# Bulletin Scolaire - Version Web

Version web de l'application Bulletin Scolaire FWB, construite avec React, TypeScript et Tailwind CSS.

## Installation

```bash
cd web
npm install
```

## Développement

```bash
npm run dev
```

Le serveur web sera disponible sur `http://localhost:3001`

## Build

```bash
npm run build
```

## Structure du projet

```
web/
├── src/
│   ├── components/       # Composants réutilisables
│   ├── pages/           # Pages principales
│   ├── hooks/           # Hooks personnalisés
│   ├── lib/             # Utilitaires et helpers
│   ├── styles/          # Fichiers CSS globaux
│   ├── App.tsx          # Composant principal
│   └── main.tsx         # Point d'entrée
├── index.html           # HTML principal
├── vite.config.ts       # Configuration Vite
├── tailwind.config.js   # Configuration Tailwind
└── tsconfig.json        # Configuration TypeScript
```

## Fonctionnalités

- Authentification multi-rôles (Admin, Enseignant, Parent)
- Évaluation par attendus FWB
- Gestion des ateliers/autonomie
- Génération de bulletins
- Portail parent
- Paramètres d'administration

## Technologies

- React 19
- TypeScript 5.9
- Vite 5
- Tailwind CSS 3
- React Router 7
- TanStack Query 5
- tRPC 11
