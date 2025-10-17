const database = require('../config/database');

/**
 * Classe Product - Modèle POO représentant un produit
 * Encapsule les données et méthodes relatives aux produits
 */
class Product {
    constructor(id, name, description, price, stock, created_at = null) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.stock = stock;
        this.created_at = created_at;
    }

    /**
     * Méthode statique pour récupérer tous les produits
     */
    static async findAll() {
        try {
            const rows = await database.all('SELECT * FROM products ORDER BY created_at DESC');
            return rows.map(row => new Product(
                row.id,
                row.name,
                row.description,
                row.price,
                row.stock,
                row.created_at
            ));
        } catch (error) {
            throw new Error(`Erreur lors de la récupération des produits: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour trouver un produit par son ID
     */
    static async findById(id) {
        try {
            const row = await database.get('SELECT * FROM products WHERE id = ?', [id]);
            if (!row) {
                return null;
            }
            return new Product(
                row.id,
                row.name,
                row.description,
                row.price,
                row.stock,
                row.created_at
            );
        } catch (error) {
            throw new Error(`Erreur lors de la récupération du produit: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour rechercher des produits par nom
     */
    static async search(searchTerm) {
        try {
            const rows = await database.all(
                'SELECT * FROM products WHERE name LIKE ? OR description LIKE ?',
                [`%${searchTerm}%`, `%${searchTerm}%`]
            );
            return rows.map(row => new Product(
                row.id,
                row.name,
                row.description,
                row.price,
                row.stock,
                row.created_at
            ));
        } catch (error) {
            throw new Error(`Erreur lors de la recherche: ${error.message}`);
        }
    }

    /**
     * Méthode statique pour créer un nouveau produit
     */
    static async create(name, description, price, stock) {
        try {
            const result = await database.run(
                'INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)',
                [name, description, price, stock]
            );
            
            return await Product.findById(result.id);
        } catch (error) {
            throw new Error(`Erreur lors de la création du produit: ${error.message}`);
        }
    }

    /**
     * Méthode d'instance pour mettre à jour le produit
     */
    async update(name, description, price, stock) {
        try {
            await database.run(
                'UPDATE products SET name = ?, description = ?, price = ?, stock = ? WHERE id = ?',
                [name, description, price, stock, this.id]
            );

            this.name = name;
            this.description = description;
            this.price = price;
            this.stock = stock;

            return this;
        } catch (error) {
            throw new Error(`Erreur lors de la mise à jour: ${error.message}`);
        }
    }

    /**
     * Méthode d'instance pour supprimer le produit
     */
    async delete() {
        try {
            await database.run('DELETE FROM products WHERE id = ?', [this.id]);
            return true;
        } catch (error) {
            throw new Error(`Erreur lors de la suppression: ${error.message}`);
        }
    }

    /**
     * Méthode d'instance pour vérifier si le produit est en stock
     */
    isInStock() {
        return this.stock > 0;
    }

    /**
     * Méthode d'instance pour mettre à jour le stock
     */
    async updateStock(quantity) {
        try {
            const newStock = this.stock + quantity;
            if (newStock < 0) {
                throw new Error('Le stock ne peut pas être négatif');
            }

            await database.run('UPDATE products SET stock = ? WHERE id = ?', [newStock, this.id]);
            this.stock = newStock;
            return this;
        } catch (error) {
            throw new Error(`Erreur lors de la mise à jour du stock: ${error.message}`);
        }
    }

    /**
     * Méthode pour valider les données du produit
     */
    static validate(name, description, price, stock) {
        const errors = [];

        if (!name || name.trim().length === 0) {
            errors.push('Le nom est requis');
        }

        if (!price || isNaN(price) || price < 0) {
            errors.push('Le prix doit être un nombre positif');
        }

        if (stock !== undefined && (isNaN(stock) || stock < 0)) {
            errors.push('Le stock doit être un nombre positif');
        }

        return errors;
    }

    /**
     * Méthode pour obtenir le prix formaté
     */
    getFormattedPrice() {
        return `${this.price.toFixed(2)} €`;
    }

    /**
     * Méthode pour obtenir une représentation JSON
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            price: this.price,
            stock: this.stock,
            inStock: this.isInStock(),
            created_at: this.created_at
        };
    }
}

module.exports = Product; 