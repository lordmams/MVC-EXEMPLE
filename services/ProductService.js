const Product = require('../models/Product');

/**
 * Service ProductService - Logique métier pour les produits
 * Exemple de couche de service en POO
 */
class ProductService {
    /**
     * Récupérer tous les produits avec statistiques
     */
    async getAllProducts() {
        try {
            const products = await Product.findAll();
            return {
                products,
                totalCount: products.length,
                totalValue: this.calculateTotalValue(products),
                inStockCount: products.filter(p => p.isInStock()).length
            };
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Récupérer un produit par ID
     */
    async getProductById(id) {
        try {
            const product = await Product.findById(id);
            if (!product) {
                throw new Error('Produit non trouvé');
            }
            return product;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Créer un nouveau produit avec validation
     */
    async createProduct(data) {
        try {
            const { name, description, price, stock } = data;

            // Validation
            const errors = Product.validate(name, description, price, stock);
            if (errors.length > 0) {
                throw new Error(errors.join(', '));
            }

            // Créer le produit
            const product = await Product.create(
                name,
                description || '',
                parseFloat(price),
                parseInt(stock) || 0
            );
            
            console.log(`✅ Produit créé: ${product.name} - ${product.getFormattedPrice()}`);
            return product;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Mettre à jour un produit
     */
    async updateProduct(id, data) {
        try {
            const product = await Product.findById(id);
            if (!product) {
                throw new Error('Produit non trouvé');
            }

            const { name, description, price, stock } = data;

            // Validation
            const errors = Product.validate(name, description, price, stock);
            if (errors.length > 0) {
                throw new Error(errors.join(', '));
            }

            // Mettre à jour
            await product.update(
                name,
                description || '',
                parseFloat(price),
                parseInt(stock) || 0
            );
            
            console.log(`✅ Produit mis à jour: ${product.name}`);
            return product;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Supprimer un produit
     */
    async deleteProduct(id) {
        try {
            const product = await Product.findById(id);
            if (!product) {
                throw new Error('Produit non trouvé');
            }

            await product.delete();
            console.log(`✅ Produit supprimé: ${product.name}`);
            return true;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Rechercher des produits
     */
    async searchProducts(searchTerm) {
        try {
            if (!searchTerm || searchTerm.trim().length === 0) {
                return await Product.findAll();
            }
            return await Product.search(searchTerm);
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Calculer la valeur totale de l'inventaire
     */
    calculateTotalValue(products) {
        if (!products || products.length === 0) return 0;
        return products.reduce((acc, product) => acc + (product.price * product.stock), 0);
    }

    /**
     * Obtenir les produits en rupture de stock
     */
    async getOutOfStockProducts() {
        try {
            const products = await Product.findAll();
            return products.filter(p => !p.isInStock());
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Obtenir des statistiques sur les produits
     */
    async getProductStatistics() {
        try {
            const products = await Product.findAll();
            
            return {
                total: products.length,
                inStock: products.filter(p => p.isInStock()).length,
                outOfStock: products.filter(p => !p.isInStock()).length,
                totalValue: this.calculateTotalValue(products),
                averagePrice: products.length > 0 
                    ? products.reduce((acc, p) => acc + p.price, 0) / products.length 
                    : 0
            };
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }

    /**
     * Mettre à jour le stock d'un produit
     */
    async adjustStock(id, quantity) {
        try {
            const product = await Product.findById(id);
            if (!product) {
                throw new Error('Produit non trouvé');
            }

            await product.updateStock(quantity);
            console.log(`✅ Stock mis à jour pour ${product.name}: ${product.stock}`);
            return product;
        } catch (error) {
            throw new Error(`Service Error: ${error.message}`);
        }
    }
}

module.exports = new ProductService(); 