const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

/**
 * Routes pour les produits
 */

// Liste des produits
router.get('/', productController.index.bind(productController));

// Formulaire de création
router.get('/new', productController.new.bind(productController));

// Créer un produit
router.post('/', productController.create.bind(productController));

// Afficher un produit
router.get('/:id', productController.show.bind(productController));

// Formulaire d'édition
router.get('/:id/edit', productController.edit.bind(productController));

// Mettre à jour un produit
router.put('/:id', productController.update.bind(productController));

// Supprimer un produit
router.delete('/:id', productController.delete.bind(productController));

module.exports = router;
