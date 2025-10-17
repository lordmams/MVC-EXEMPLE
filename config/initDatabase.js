const database = require('./database');

/**
 * Script d'initialisation de la base de données
 * Crée les tables et insère des données de test
 */
async function initDatabase() {
    try {
        await database.connect();
        const db = database.getDb();

        console.log('🔧 Initialisation de la base de données...');

        // Créer la table users
        await database.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                age INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Table users créée');

        // Créer la table products
        await database.run(`
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                stock INTEGER DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log('✅ Table products créée');

        // Vérifier si des données existent déjà
        const userCount = await database.get('SELECT COUNT(*) as count FROM users');
        const productCount = await database.get('SELECT COUNT(*) as count FROM products');

        // Insérer des données de test si les tables sont vides
        if (userCount.count === 0) {
            const users = [
                { name: 'Alice Dupont', email: 'alice@example.com', age: 28 },
                { name: 'Bob Martin', email: 'bob@example.com', age: 35 },
                { name: 'Charlie Durand', email: 'charlie@example.com', age: 42 },
                { name: 'Diana Leroy', email: 'diana@example.com', age: 31 }
            ];

            for (const user of users) {
                await database.run(
                    'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
                    [user.name, user.email, user.age]
                );
            }
            console.log('✅ Données de test insérées dans users');
        }

        if (productCount.count === 0) {
            const products = [
                { name: 'Ordinateur Portable', description: 'Dell XPS 15, 16GB RAM, 512GB SSD', price: 1299.99, stock: 10 },
                { name: 'Souris Gaming', description: 'Logitech G502, RGB', price: 79.99, stock: 50 },
                { name: 'Clavier Mécanique', description: 'Corsair K70, Cherry MX', price: 149.99, stock: 25 },
                { name: 'Écran 27"', description: 'Samsung 4K, 144Hz', price: 499.99, stock: 15 },
                { name: 'Webcam HD', description: 'Logitech C920, 1080p', price: 89.99, stock: 30 }
            ];

            for (const product of products) {
                await database.run(
                    'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
                    [product.name, product.description, product.price, product.stock]
                );
            }
            console.log('✅ Données de test insérées dans products');
        }

        console.log('✅ Base de données initialisée avec succès!');
        console.log('📊 Vous pouvez maintenant lancer le serveur avec: npm start');

    } catch (error) {
        console.error('❌ Erreur lors de l\'initialisation:', error.message);
    } finally {
        await database.close();
    }
}

// Exécuter l'initialisation
initDatabase(); 