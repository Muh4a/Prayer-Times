# 🕌 Temps de prières

Application web permettant de consulter les horaires des cinq prières quotidiennes en fonction de sa localisation géographique. Elle propose également un affichage bilingue (français/arabe), les dates grégorienne et hégirienne ainsi qu'un compte à rebours vers la prochaine prière.

## ✨ Fonctionnalités

- **Horaires de prières :** affichage des horaires des cinq prières quotidiennes ainsi que du Chourouk.
- **Prochaine prière :** identification de la prochaine prière avec un compte à rebours actualisé en temps réel.
- **Localisation automatique :** détection de la position géographique de l'utilisateur à l'aide de la géolocalisation du navigateur.
- **Recherche de ville :** possibilité de rechercher et de sélectionner manuellement une ville pour consulter ses horaires.
- **Dates :** affichage des dates grégorienne et hégirienne.
- **Horloge en temps réel :** actualisation automatique de l'heure locale.
- **Multilingue :** interface disponible en français et en arabe.
- **Responsive Design :** interface adaptée aux ordinateurs, tablettes et smartphones.

## 🛠️ Technologies utilisées

### Frontend
- [React](https://react.dev/) — Bibliothèque JavaScript pour la création d'interfaces utilisateur.
- [Vite](https://vite.dev/) — Outil de développement et de build.
- [JavaScript](https://developer.mozilla.org/fr/docs/Web/JavaScript) — Langage de programmation.
- [Bootstrap](https://getbootstrap.com/) — Framework CSS.
- [React Bootstrap](https://react-bootstrap.netlify.app/) — Composants Bootstrap pour React.
- [Iconoir React](https://iconoir.com/) — Bibliothèque d'icônes.
- CSS3 — Mise en forme et responsive design.

### API
- [AlAdhan API](https://aladhan.com/prayer-times-api) — Récupération des horaires de prières et des dates hégiriennes.
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) — Recherche de villes et récupération de leurs coordonnées géographiques.
- [BigDataCloud](https://www.bigdatacloud.com/) — Géocodage inversé pour identifier une localisation à partir de coordonnées GPS.

## 🚀 Installation et lancement

### Prérequis
- [Node.js](https://nodejs.org/)
- npm (installé avec Node.js)
- Git

### 1. Cloner le dépôt

```bash
git clone https://github.com/Muh4a/Prayer-Times.git
```

### 2. Accéder au dossier du projet

```bash
cd Prayer-Times
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse indiquée dans le terminal, généralement `http://localhost:5173`.

### 5. Générer une version de production

```bash
npm run build
```

Pour prévisualiser la version de production :

```bash
npm run preview
```

## 📁 Structure du projet

```text
Prayer-Times/
├── public/
│   └── Images/
├── src/
│   ├── components/
│   │   ├── ErreurAPI.jsx
│   │   ├── LocationSelector.jsx
│   │   ├── Navbar.jsx
│   │   ├── NextPrayer.jsx
│   │   ├── PrayerCard.jsx
│   │   └── PrayersList.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🌐 API et données

Les horaires de prières sont récupérés à partir de l'API AlAdhan, en utilisant les coordonnées géographiques de la localisation sélectionnée.

La recherche de villes repose sur l'API de géocodage Open-Meteo. La géolocalisation du navigateur permet également de récupérer automatiquement la position de l'utilisateur.

**Remarque :** l'utilisation de la géolocalisation nécessite l'autorisation de l'utilisateur et une connexion sécurisée (HTTPS), sauf en environnement local (`localhost`).

## 📌 État du projet

🚧 Projet en cours de développement.

De nouvelles fonctionnalités et améliorations pourront être ajoutées progressivement.
