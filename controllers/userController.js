const userService = require('../services/UserService');

/**
 * Contrôleur UserController
 * Gère les requêtes HTTP relatives aux utilisateurs
 */
class UserController {
    /**
     * GET /users - Afficher la liste des utilisateurs
     */
    async index(req, res, next) {
        try {
            const data = await userService.getAllUsers();
            res.render('users/index', {
                title: 'Liste des Utilisateurs',
                users: data.users,
                totalCount: data.totalCount,
                averageAge: data.averageAge
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /users/new - Afficher le formulaire de création
     */
    async new(req, res) {
        res.render('users/new', {
            title: 'Nouvel Utilisateur',
            error: null
        });
    }

    /**
     * POST /users - Créer un nouvel utilisateur
     */
    async create(req, res, next) {
        try {
            await userService.createUser(req.body);
            res.redirect('/users');
        } catch (error) {
            res.render('users/new', {
                title: 'Nouvel Utilisateur',
                error: error.message
            });
        }
    }

    /**
     * GET /users/:id - Afficher les détails d'un utilisateur
     */
    async show(req, res, next) {
        try {
            const user = await userService.getUserById(req.params.id);
            res.render('users/show', {
                title: `Utilisateur: ${user.name}`,
                user
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /users/:id/edit - Afficher le formulaire d'édition
     */
    async edit(req, res, next) {
        try {
            const user = await userService.getUserById(req.params.id);
            res.render('users/edit', {
                title: `Modifier: ${user.name}`,
                user,
                error: null
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /users/:id - Mettre à jour un utilisateur
     */
    async update(req, res, next) {
        try {
            await userService.updateUser(req.params.id, req.body);
            res.redirect(`/users/${req.params.id}`);
        } catch (error) {
            const user = await userService.getUserById(req.params.id);
            res.render('users/edit', {
                title: `Modifier: ${user.name}`,
                user,
                error: error.message
            });
        }
    }

    /**
     * DELETE /users/:id - Supprimer un utilisateur
     */
    async delete(req, res, next) {
        try {
            await userService.deleteUser(req.params.id);
            res.redirect('/users');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new UserController(); 