const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const database = require('./config/database');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

// Import des routes
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// Initialisation de l'application
const app = express();
const PORT = process.env.PORT || 3000;

// Configuration du moteur de templates EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method')); // Support pour PUT et DELETE depuis les formulaires
app.use(express.static(path.join(__dirname, 'public')));

// Middleware de logging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Accueil - Projet MVC' });
});

app.use('/users', userRoutes);
app.use('/products', productRoutes);

// Gestion des erreurs 404
app.use(notFoundHandler);

// Gestion des erreurs
app.use(errorHandler);

// Démarrage du serveur
async function startServer() {
    try {
        // Connexion à la base de données
        await database.connect();
        
        // Démarrage du serveur
        app.listen(PORT, () => {
            console.log('');
            console.log('🚀 ========================================');
            console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
            console.log('🚀 ========================================');
            console.log('');
            console.log('📚 Architecture MVC avec POO et Base de Données');
            console.log('');
            console.log('🔗 Routes disponibles:');
            console.log(`   - http://localhost:${PORT}/`);
            console.log(`   - http://localhost:${PORT}/users`);
            console.log(`   - http://localhost:${PORT}/products`);
            console.log('');
            console.log('💡 Appuyez sur Ctrl+C pour arrêter le serveur');
            console.log('');
        });
    } catch (error) {
        console.error('❌ Erreur au démarrage du serveur:', error.message);
        process.exit(1);
    }
}

// Gestion de l'arrêt gracieux
process.on('SIGINT', async () => {
    console.log('\n⏸️  Arrêt du serveur...');
    await database.close();
    process.exit(0);
});

// Démarrer le serveur
startServer();
