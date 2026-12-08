# 🕌 Temps de prières

Application web permettant de consulter les horaires des cinq prières quotidiennes (Fajr, Dhuhr, Asr, Maghrib et Isha) en fonction de sa localisation.

Le projet est développé avec React et Vite dans le cadre d'un exercice pratique visant à mettre en œuvre les concepts du développement front-end, notamment les composants React, les hooks et la consommation d'API.

## ✨ Fonctionnalités

- Affichage des horaires des cinq prières quotidiennes.
- Affichage de la date grégorienne et hégirienne.
- Affichage du prochain temps de prière.
- Affichage de l'heure en temps réel.
- Affichage de la localisation sélectionnée.
- Interface utilisateur responsive.

## 🛠️ Technologies utilisées

- **React** – Développement de l'interface utilisateur.
- **Vite** – Environnement de développement et outil de build.
- **JavaScript (ES6+)** – Logique de l'application.
- **Bootstrap** – Mise en forme et responsive design.
- **CSS3** – Personnalisation des styles.
- **Iconoir React** – Bibliothèque d'icônes.
- **AlAdhan API** – Récupération des horaires de prières.

## 🚀 Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/)
- npm (installé avec Node.js)
- Git (facultatif)

### 1. Cloner le dépôt

```bash
git clone <URL_DU_DEPOT>
```

### 2. Accéder au dossier du projet

```bash
cd muh4a-prayer-times
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse indiquée dans le terminal, généralement :

http://localhost:5173

## 📁 Structure du projet

```text
muh4a-prayer-times/
├── public/
│   └── Images/
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── PrayerCard/
│   │   └── ...
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🌐 API

Les horaires de prières sont récupérés à partir de l'API **AlAdhan**.

Documentation officielle : https://aladhan.com/prayer-times-api

## 📌 État du projet

Projet en cours de développement. De nouvelles fonctionnalités et améliorations pourront être ajoutées progressivement.

## 👨‍💻 Auteur

Développé dans le cadre d'un projet d'apprentissage du développement web avec React.
