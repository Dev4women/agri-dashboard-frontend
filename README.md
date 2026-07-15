# Agri Dashboard Frontend

Interface React pour le Dashboard Agricole Algérien — permet aux agriculteurs de gérer leurs parcelles, consulter la météo en temps réel, et obtenir des recommandations générées par IA (Google Gemini) en 3 langues (arabe, français, anglais).

## Contexte du projet

Ce projet a été conçu comme réponse concrète à un enjeu national algérien : la souveraineté alimentaire et l'aide aux agriculteurs face aux aléas climatiques. L'interface est pensée pour être accessible à un public trilingue (arabe, français, anglais), reflet de la réalité linguistique du pays.

## Stack technique
- React + Vite
- Redux Toolkit (state management : authentification, parcelles)
- React Router DOM (navigation SPA)
- Axios (appels API)
- CSS responsive (mobile, tablette, desktop)

## Installation

```bash
npm install
npm run dev
```

Le backend associé doit tourner sur `http://localhost:3001`.

## Backend associé

Ce frontend consomme l'API disponible ici :
[agri-dashboard-api](https://github.com/Dev4women/agri-dashboard-api)

## Identifiants de test

- Email : agriculteur@test.com
- Mot de passe : 123456

*Il est aussi possible de créer un nouveau compte via la page d'inscription.*

## Fonctionnalités

- **Authentification** : inscription et connexion via JWT
- **Gestion des parcelles** : créer, consulter, modifier, supprimer des parcelles agricoles (culture, wilaya, surface, présence de serre, arbres d'ombrage, type d'irrigation)
- **Météo en temps réel** : affichage automatique de la météo pour chaque parcelle selon sa wilaya
- **Recommandations IA** : génération de conseils agricoles personnalisés (culture + météo + caractéristiques de la parcelle) en arabe, français et anglais, via l'API Google Gemini
- **Interface trilingue** : tous les textes de l'interface sont affichés en arabe, français et anglais
- **Responsive design** : interface adaptée mobile, tablette et desktop
- **Routes protégées** : les pages de gestion nécessitent une authentification (redirection automatique vers la connexion)

## Structure du projet

```
src/
  components/    → Navbar, ProtectedRoute, WeatherCard, RecommandationCard
  pages/         → Login, Register, Dashboard, ParcelleForm, ParcelleDetail
  services/      → api.js (appels backend), auth.js (gestion JWT)
  store/         → Redux Toolkit (authSlice, parcellesSlice)
```