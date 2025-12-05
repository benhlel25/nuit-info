# Installation

## Prérequis

1. **Node.js** (v18+) et **npm**
2. **MongoDB** installé et en cours d'exécution

## Étapes d'installation

### 1. Installer toutes les dépendances

```powershell
# À la racine du projet
npm install

# Installer les dépendances du serveur
cd server
npm install

# Installer les dépendances du client
cd ../client
npm install
cd ..
```

### 2. Démarrer MongoDB

Assurez-vous que MongoDB est en cours d'exécution :

```powershell
mongod
```

### 3. Alimenter la base de données

```powershell
cd server
npm run seed
cd ..
```

### 4. Démarrer l'application

Vous avez deux options :

**Option A - Tout en même temps (recommandé)**
```powershell
npm run dev
```

**Option B - Séparément**
```powershell
# Terminal 1
cd server
npm run dev

# Terminal 2
cd client
npm run dev
```

### 5. Accéder à l'application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## Dépannage

**MongoDBConnectionError**: Vérifiez que MongoDB est bien démarré
**Port déjà utilisé**: Changez le PORT dans server/.env
**Modules manquants**: Relancez `npm install` dans chaque dossier
