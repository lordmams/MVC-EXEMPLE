const database = require('../config/database');

/**
 * Classe User - Modèle POO représentant un utilisateur
 * Encapsule les données et méthodes relatives aux utilisateurs
 */
class User {
    constructor(id, name, email, age, created_at = null) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.age = age;
        this.created_at = created_at;
    }

    /**
     * Méthode statique pour récupérer tous les utilisateurs
     */
    static async findAll() {
        try {
            const rows = await database.all('SELECT * FROM users ORDER BY created_at DESC');
            return rows.map(row => new User(row.id, row.name, row.email, row.age, row.created_at));
        } catch (error) {
            throw new Error(`Erreur lors de la récupération des utilisateurs: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour trouver un utilisateur par son ID
     */
    static async findById(id) {
        try {
            const row = await database.get('SELECT * FROM users WHERE id = ?', [id]);
            if (!row) {
                return null;
            }
            return new User(row.id, row.name, row.email, row.age, row.created_at);
        } catch (error) {
            throw new Error(`Erreur lors de la récupération de l'utilisateur: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour trouver un utilisateur par email
     */
    static async findByEmail(email) {
        try {
            const row = await database.get('SELECT * FROM users WHERE email = ?', [email]);
            if (!row) {
                return null;
            }
            return new User(row.id, row.name, row.email, row.age, row.created_at);
        } catch (error) {
            throw new Error(`Erreur lors de la recherche par email: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour créer un nouvel utilisateur
     */
    static async create(name, email, age) {
        try {
            // Vérifier si l'email existe déjà
            const existing = await User.findByEmail(email);
            if (existing) {
                throw new Error('Un utilisateur avec cet email existe déjà');
            }

            const result = await database.run(
                'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
                [name, email, age]
            );
            
            return await User.findById(result.id);
        } catch (error) {
            throw new Error(`Erreur lors de la création de l'utilisateur: ${error.message}`);
        }
    }

    /**
     * Méthode d'instance pour mettre à jour l'utilisateur
     */
    async update(name, email, age) {
        try {
            // Vérifier si l'email est déjà utilisé par un autre utilisateur
            if (email !== this.email) {
                const existing = await User.findByEmail(email);
                if (existing && existing.id !== this.id) {
                    throw new Error('Un autre utilisateur utilise déjà cet email');
                }
            }

            await database.run(
                'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?',
                [name, email, age, this.id]
            );

            this.name = name;
            this.email = email;
            this.age = age;

            return this;
        } catch (error) {
            throw new Error(`Erreur lors de la mise à jour: ${error.message}`);
        }
    }

    /**
     * Méthode d'instance pour supprimer l'utilisateur
     */
    async delete() {
        try {
            await database.run('DELETE FROM users WHERE id = ?', [this.id]);
            return true;
        } catch (error) {
            throw new Error(`Erreur lors de la suppression: ${error.message}`);
        }
    }

    /**
     * Méthode pour valider les données de l'utilisateur
     */
    static validate(name, email, age) {
        const errors = [];

        if (!name || name.trim().length === 0) {
            errors.push('Le nom est requis');
        }

        if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
            errors.push('Un email valide est requis');
        }

        if (age && (age < 0 || age > 150)) {
            errors.push('L\'âge doit être entre 0 et 150');
        }

        return errors;
    }

    /**
     * Méthode pour obtenir une représentation JSON
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            age: this.age,
            created_at: this.created_at
        };
    }
}

module.exports = User; 