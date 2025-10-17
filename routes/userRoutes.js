const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

/**
 * Routes pour les utilisateurs
 */

// Liste des utilisateurs
router.get('/', userController.index.bind(userController));

// Formulaire de création
router.get('/new', userController.new.bind(userController));

// Créer un utilisateur
router.post('/', userController.create.bind(userController));

// Afficher un utilisateur
router.get('/:id', userController.show.bind(userController));

// Formulaire d'édition
router.get('/:id/edit', userController.edit.bind(userController));

// Mettre à jour un utilisateur
router.put('/:id', userController.update.bind(userController));

// Supprimer un utilisateur
router.delete('/:id', userController.delete.bind(userController));

module.exports = router; 