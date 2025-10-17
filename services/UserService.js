const User = require('../models/User');

/**
 * Service UserService - Logique métier pour les utilisateurs
 * Exemple de couche de service en POO
 */
class UserService {
    /**
     * Récupérer tous les utilisateurs avec statistiques
     */
    async getAllUsers() {
        try {
            const users = await User.findAll();
            return {
                users,
                totalCount: users.length,
                averageAge: this.calculateAverageAge(users)
            };
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Récupérer un utilisateur par ID
     */
    async getUserById(id) {
        try {
            const user = await User.findById(id);
            if (!user) {
                throw new Error('Utilisateur non trouvé');
            }
            return user;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Créer un nouvel utilisateur avec validation
     */
    async createUser(data) {
        try {
            const { name, email, age } = data;

            // Validation
            const errors = User.validate(name, email, age);
            if (errors.length > 0) {
                throw new Error(errors.join(', '));
            }

            // Créer l'utilisateur
            const user = await User.create(name, email, parseInt(age) || null);
            
            console.log(`✅ Utilisateur créé: ${user.name} (${user.email})`);
            return user;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Mettre à jour un utilisateur
     */
    async updateUser(id, data) {
        try {
            const user = await User.findById(id);
            if (!user) {
                throw new Error('Utilisateur non trouvé');
            }

            const { name, email, age } = data;

            // Validation
            const errors = User.validate(name, email, age);
            if (errors.length > 0) {
                throw new Error(errors.join(', '));
            }

            // Mettre à jour
            await user.update(name, email, parseInt(age) || null);
            
            console.log(`✅ Utilisateur mis à jour: ${user.name}`);
            return user;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Supprimer un utilisateur
     */
    async deleteUser(id) {
        try {
            const user = await User.findById(id);
            if (!user) {
                throw new Error('Utilisateur non trouvé');
            }

            await user.delete();
            console.log(`✅ Utilisateur supprimé: ${user.name}`);
            return true;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Calculer l'âge moyen des utilisateurs
     */
    calculateAverageAge(users) {
        if (!users || users.length === 0) return 0;
        
        const usersWithAge = users.filter(u => u.age !== null && u.age !== undefined);
        if (usersWithAge.length === 0) return 0;

        const sum = usersWithAge.reduce((acc, user) => acc + user.age, 0);
        return Math.round(sum / usersWithAge.length);
    }

    /**
     * Vérifier si un email est disponible
     */
    async isEmailAvailable(email) {
        try {
            const user = await User.findByEmail(email);
            return user === null;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Obtenir des statistiques sur les utilisateurs
     */
    async getUserStatistics() {
        try {
            const users = await User.findAll();
            
            return {
                total: users.length,
                averageAge: this.calculateAverageAge(users),
                youngestAge: Math.min(...users.filter(u => u.age).map(u => u.age)),
                oldestAge: Math.max(...users.filter(u => u.age).map(u => u.age))
            };
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }
}

module.exports = new UserService(); 