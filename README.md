# NIRD MERN Stack Application

Application web futuriste pour NIRD (Numérique Inclusif, Responsable et Durable) utilisant la stack MERN (MongoDB, Express, React, Node.js).

## 🎨 Design

- **Theme**: Futuriste "Résistance Numérique"
- **Couleurs**: Fond sombre + accents néon cyan et vert lime
- **Effets**: Particules animées, glassmorphisme, parallax
- **Responsive**: Mobile, tablette et desktop

## 🛠️ Technologies

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- CORS, Helmet, Rate Limiting

### Frontend
- React 18
- Vite
- React Router DOM
- Axios

## 📦 Installation

### Prérequis
- Node.js 18+ installé
- MongoDB installé et en cours d'exécution sur `mongodb://localhost:27017`

### Installation pas à pas

1. **Installation des dépendances**
```powershell
# Dépendance racine
npm install

# Installer serveur
cd server
npm install

# Installer client
cd ../client
npm install
cd ..
```

2. **Configuration de MongoDB**

Assurez-vous que MongoDB est en cours d'exécution :
```powershell
# Démarrer MongoDB (si nécessaire)
mongod
```

3. **Seeddata - Alimenter la base de données**
```powershell
cd server
npm run seed
```

4. **Démarrer l'application**

Option 1 - Tout démarrer en même temps (recommandé) :
```powershell
# À la racine du projet
npm run dev
```

Option 2 - Démarrer séparément :
```powershell
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## 🚀 Utilisation

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

## 📡 API Endpoints

### Pillars
- `GET /api/pillars` - Tous les piliers
- `GET /api/pillars/:id` - Pilier par ID
- `GET /api/pillars/number/:number` - Pilier par numéro (1, 2, 3)

### Content
- `GET /api/content` - Tout le contenu
- `GET /api/content/section/:section` - Contenu par section

### Navigation
- `GET /api/navigation` - Tous les éléments de navigation

## 📁 Structure du projet

```
site/
├── client/              # Frontend React
│   ├── src/
│   │   ├── components/  # Composants React
│   │   ├── pages/       # Pages
│   │   ├── hooks/       # Custom hooks
│   │   └── styles/      # CSS
│   └── package.json
├── server/              # Backend Express
│   ├── config/          # Configuration + seed
│   ├── models/          # Modèles MongoDB
│   ├── routes/          # Routes API
│   └── server.js
└── package.json         # Scripts racine
```

## 🎯 Fonctionnalités

✅ Parti cules animées en arrière-plan  
✅ Interface glassmorphique avec effets néon  
✅ Navigation responsive avec menu mobile  
✅ Animations de défilement (scroll)  
✅ Effet parallax sur le héro  
✅ Cartes interactives pour les 3 piliers  
✅ API REST complète  
✅ Base de données MongoDB  

## 🔧 Scripts disponibles

### Racine
- `npm run dev` - Démarre client + serveur
- `npm run client` - Démarre uniquement le client
- `npm run server` - Démarre uniquement le serveur

### Server
- `npm run dev` - Mode développement avec nodemon
- `npm run seed` - Alimenter la base de données
- `npm start` - Démarrer en production

### Client
- `npm run dev` - Mode développement
- `npm run build` - Build pour production
- `npm run preview` - Prévisualiser le build

## 🌐 Déploiement

### Build de production
```powershell
# Build du frontend
cd client
npm run build

# Le dossier dist/ contient les fichiers statiques
```

### Variables d'environnement
Modifier `server/.env` pour la configuration :
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb://your-mongo-uri
```

## 📝 Licence

MIT

## 👨‍💻 Développement

Ce projet préserve toutes les fonctionnalités du site NIRD original tout en ajoutant une architecture moderne et évolutive.
