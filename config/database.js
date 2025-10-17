const sqlite3 = require('sqlite3').verbose();
const path = require('path');

/**
 * Classe Database - Singleton pour gérer la connexion à la base de données
 * Exemple de POO avec un pattern Singleton
 */
class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }

        this.db = null;
        Database.instance = this;
    }

    /**
     * Connexion à la base de données
     */
    connect() {
        return new Promise((resolve, reject) => {
            const dbPath = path.join(__dirname, '..', 'database.sqlite');
            
            this.db = new sqlite3.Database(dbPath, (err) => {
                if (err) {
                    console.error('Erreur de connexion à la base de données:', err.message);
                    reject(err);
                } else {
                    console.log('✅ Connecté à la base de données SQLite');
                    resolve(this.db);
                }
            });
        });
    }

    /**
     * Obtenir l'instance de la base de données
     */
    getDb() {
        if (!this.db) {
            throw new Error('La base de données n\'est pas connectée. Appelez connect() d\'abord.');
        }
        return this.db;
    }

    /**
     * Exécuter une requête SQL
     */
    run(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.run(sql, params, function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, changes: this.changes });
                }
            });
        });
    }

    /**
     * Récupérer une seule ligne
     */
    get(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.get(sql, params, (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    /**
     * Récupérer toutes les lignes
     */
    all(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.db.all(sql, params, (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    /**
     * Fermer la connexion
     */
    close() {
        return new Promise((resolve, reject) => {
            if (this.db) {
                this.db.close((err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('✅ Connexion à la base de données fermée');
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    }
}

// Export d'une instance unique (Singleton)
const database = new Database();
module.exports = database; 