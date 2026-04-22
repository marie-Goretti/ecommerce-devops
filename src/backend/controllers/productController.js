const { Product } = require('../models');
const { Op } = require('sequelize');

// GET /api/products
exports.getAllProducts = async (req, res) => {
  try {
    const { page = 1, limit = 12, category, search } = req.query;
    const offset = (page - 1) * limit;
    const where = {};

    if (category) where.category = category;
    if (search) {
      where.name = { [Op.iLike]: `%${search}%` }; // iLike = insensible à la casse
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['createdAt', 'DESC']]
    });

    res.json({
      products,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// GET /api/products/:id
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produit introuvable' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// POST /api/products  (admin seulement)
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, imageUrl, stock, category } = req.body;
    if (!name || !price || !category) {
      return res.status(400).json({ error: 'name, price et category sont requis' });
    }
    const product = await Product.create({ name, description, price, imageUrl, stock: stock || 0, category });
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// PUT /api/products/:id  (admin seulement)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produit introuvable' });
    await product.update(req.body);
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// DELETE /api/products/:id  (admin seulement)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produit introuvable' });
    await product.destroy();
    res.json({ message: 'Produit supprimé' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};