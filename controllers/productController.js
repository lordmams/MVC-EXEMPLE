const productService = require('../services/ProductService');

/**
 * Contrôleur ProductController
 * Gère les requêtes HTTP relatives aux produits
 */
class ProductController {
    /**
     * GET /products - Afficher la liste des produits
     */
    async index(req, res, next) {
        try {
            const data = await productService.getAllProducts();
            res.render('products/index', {
                title: 'Liste des Produits',
                products: data.products,
                totalCount: data.totalCount,
                totalValue: data.totalValue.toFixed(2),
                inStockCount: data.inStockCount
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /products/new - Afficher le formulaire de création
     */
    async new(req, res) {
        res.render('products/new', {
            title: 'Nouveau Produit',
            error: null
        });
    }

    /**
     * POST /products - Créer un nouveau produit
     */
    async create(req, res, next) {
        try {
            await productService.createProduct(req.body);
            res.redirect('/products');
        } catch (error) {
            res.render('products/new', {
                title: 'Nouveau Produit',
                error: error.message
            });
        }
    }

    /**
     * GET /products/:id - Afficher les détails d'un produit
     */
    async show(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            res.render('products/show', {
                title: `Produit: ${product.name}`,
                product
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * GET /products/:id/edit - Afficher le formulaire d'édition
     */
    async edit(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);
            res.render('products/edit', {
                title: `Modifier: ${product.name}`,
                product,
                error: null
            });
        } catch (error) {
            next(error);
        }
    }

    /**
     * PUT /products/:id - Mettre à jour un produit
     */
    async update(req, res, next) {
        try {
            await productService.updateProduct(req.params.id, req.body);
            res.redirect(`/products/${req.params.id}`);
        } catch (error) {
            const product = await productService.getProductById(req.params.id);
            res.render('products/edit', {
                title: `Modifier: ${product.name}`,
                product,
                error: error.message
            });
        }
    }

    /**
     * DELETE /products/:id - Supprimer un produit
     */
    async delete(req, res, next) {
        try {
            await productService.deleteProduct(req.params.id);
            res.redirect('/products');
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController(); 