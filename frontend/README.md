# 🍲 Garba Choco - Plateforme de vente de Garba

Application web complète MERN Stack pour la vente de poisson Garba avec interface client et administration.

## 🚀 Technologies utilisées

- **Frontend:** React.js + Bootstrap 5
- **Backend:** Node.js + Express.js
- **Base de données:** MongoDB
- **Authentification:** JWT
- **Upload de fichiers:** Multer
- **Graphiques:** Chart.js
- **Icônes:** React Icons

## 📦 Installation

### Prérequis
- Node.js (v16+)
- MongoDB (local ou Atlas)
- npm ou yarn

### Backend

```bash
cd backend
npm install

# Créer le dossier uploads
mkdir uploads

# Démarrer le serveur
npm run dev
```

Le backend sera accessible sur `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install

# Démarrer l'application
npm run dev
```

Le frontend sera accessible sur `http://localhost:3000`

## 🔐 Compte administrateur de test

Pour créer un compte admin, utilisez MongoDB Compass ou la console MongoDB :

```javascript
use garba-choco
db.users.insertOne({
  nom: "Administrateur",
  email: "admin@garbachoco.ci",
  mot_de_passe: "$2a$10$YourHashedPasswordHere", // Hash de "admin123"
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Ou créez un script d'initialisation `backend/seed.js` :

```javascript
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/garba-choco')
  .then(async () => {
    const admin = new User({
      nom: 'Administrateur',
      email: 'admin@garbachoco.ci',
      mot_de_passe: 'admin123',
      role: 'admin'
    });
    await admin.save();
    console.log('Admin créé avec succès');
    process.exit(0);
  });
```

Exécutez : `node backend/seed.js`

## 🎨 Fonctionnalités

### Partie Client (Publique)
- ✅ Navbar glassmorphique moderne
- ✅ Section héros avec présentation
- ✅ Section à propos
- ✅ Catalogue de produits avec cartes animées
- ✅ Notation 5 étoiles
- ✅ Barre de recherche
- ✅ Bouton "Commander par WhatsApp"
- ✅ Footer complet

### Partie Admin (Privée)
- ✅ Authentification JWT sécurisée
- ✅ Dashboard avec statistiques
- ✅ Gestion complète des produits (CRUD)
- ✅ Upload d'images
- ✅ Gestion des commandes
- ✅ Changement de statut (En attente, Livrée, Annulée)
- ✅ Graphiques Chart.js :
  - Commandes par jour/semaine/mois
  - Produits les plus vendus
  - Répartition par statut
  - Revenus totaux

## 🌐 Routes API

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### Produits
- `GET /api/products` - Liste des produits (+ filtres)
- `GET /api/products/:id` - Détails d'un produit
- `POST /api/products` - Créer (admin)
- `PUT /api/products/:id` - Modifier (admin)
- `DELETE /api/products/:id` - Supprimer (admin)

### Commandes
- `GET /api/orders` - Liste (admin)
- `POST /api/orders` - Créer une commande
- `PUT /api/orders/:id` - Modifier statut (admin)
- `DELETE /api/orders/:id` - Supprimer (admin)

### Statistiques
- `GET /api/stats` - Statistiques complètes (admin)

## 🎯 Palette de couleurs

- 🟡 **Jaune doré** (#FFD700)
- 🔴 **Rouge piment** (#DC143C)
- 🟢 **Vert basilic** (#228B22)
- ⚪ **Blanc crème** (#FFF8DC)

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte à tous les écrans (mobile, tablette, desktop).

## 🔒 Sécurité

- Mots de passe hashés avec bcrypt
- Authentification JWT
- Routes protégées avec middleware
- Validation des fichiers uploadés

## 📞 Contact WhatsApp

Numéro configuré : **+225 07 00 00 00 00**

Pour modifier : changez le numéro dans `frontend/src/pages/Home.js`

## 🚀 Déploiement

### Backend (Heroku/Railway)
1. Configurez les variables d'environnement
2. Connectez MongoDB Atlas
3. Déployez le code

### Frontend (Vercel/Netlify)
1. Modifiez l'URL de l'API dans `frontend/src/services/api.js`
2. Construisez : `npm run build`
3. Déployez le dossier `build/`

## 📝 Licence

MIT

## 👨‍💻 Auteur

Garba Choco Team - 2024
```