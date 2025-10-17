# Projet MVC Express avec POO et Base de Données

## 📋 Description

Ce projet est un exemple complet d'une architecture **MVC (Model-View-Controller)** utilisant **Express.js**, la **Programmation Orientée Objet (POO)** et une base de données **SQLite**.

## 🏗️ Architecture

```
mvc-express-example/
├── server.js              # Point d'entrée de l'application
├── config/
│   ├── database.js        # Configuration et connexion à la BDD
│   └── initDatabase.js    # Script d'initialisation de la BDD
├── models/                # Modèles POO (couche données)
│   ├── User.js
│   └── Product.js
├── controllers/           # Contrôleurs (logique de traitement)
│   ├── userController.js
│   └── productController.js
├── services/              # Services métier (logique business en POO)
│   ├── UserService.js
│   └── ProductService.js
├── routes/                # Définition des routes
│   ├── userRoutes.js
│   └── productRoutes.js
├── middlewares/           # Middlewares personnalisés
│   └── errorHandler.js
├── views/                 # Vues (templates EJS)
│   ├── layout.ejs
│   ├── index.ejs
│   ├── users/
│   └── products/
└── public/                # Fichiers statiques (CSS, JS)
    ├── css/
    └── js/
```

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Initialiser la base de données
npm run init-db

# Démarrer le serveur
npm start

# Ou en mode développement avec nodemon
npm run dev
```

## 📦 Dépendances

- **express** : Framework web
- **ejs** : Moteur de templates
- **sqlite3** : Base de données SQLite
- **body-parser** : Parser pour les requêtes
- **method-override** : Support des méthodes HTTP PUT/DELETE

## 🎯 Fonctionnalités

### Gestion des Utilisateurs
- ✅ Lister tous les utilisateurs
- ✅ Voir un utilisateur
- ✅ Créer un utilisateur
- ✅ Modifier un utilisateur
- ✅ Supprimer un utilisateur

### Gestion des Produits
- ✅ Lister tous les produits
- ✅ Voir un produit
- ✅ Créer un produit
- ✅ Modifier un produit
- ✅ Supprimer un produit

## 🔍 Concepts Démontrés

### 1. **Architecture MVC**
- **Model** : Classes POO qui représentent les entités (User, Product)
- **View** : Templates EJS pour l'affichage
- **Controller** : Logique de gestion des requêtes/réponses

### 2. **Programmation Orientée Objet**
- Classes avec constructeurs
- Méthodes d'instance et statiques
- Encapsulation des données
- Services métier en POO

### 3. **Base de Données**
- CRUD complet (Create, Read, Update, Delete)
- Requêtes SQL avec SQLite
- Gestion des erreurs

### 4. **Bonnes Pratiques**
- Séparation des responsabilités
- Middleware de gestion d'erreurs
- Code réutilisable et maintenable
- Architecture scalable

## 🌐 Routes Disponibles

### Utilisateurs
- `GET /` - Page d'accueil
- `GET /users` - Liste des utilisateurs
- `GET /users/new` - Formulaire de création
- `POST /users` - Créer un utilisateur
- `GET /users/:id` - Détails d'un utilisateur
- `GET /users/:id/edit` - Formulaire d'édition
- `PUT /users/:id` - Modifier un utilisateur
- `DELETE /users/:id` - Supprimer un utilisateur

### Produits
- `GET /products` - Liste des produits
- `GET /products/new` - Formulaire de création
- `POST /products` - Créer un produit
- `GET /products/:id` - Détails d'un produit
- `GET /products/:id/edit` - Formulaire d'édition
- `PUT /products/:id` - Modifier un produit
- `DELETE /products/:id` - Supprimer un produit

## 📚 Utilisation

1. Accédez à `http://localhost:3000`
2. Naviguez vers "Utilisateurs" ou "Produits"
3. Testez les opérations CRUD (Create, Read, Update, Delete)

## 🎓 Points d'Apprentissage

Ce projet illustre :
- Comment structurer une application Express avec MVC
- Comment utiliser la POO en JavaScript
- Comment intégrer une base de données
- Comment séparer la logique métier des contrôleurs
- Comment créer des routes RESTful
- Comment utiliser des templates EJS 