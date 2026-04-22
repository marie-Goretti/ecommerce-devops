const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middlewares/auth');

// Routes publiques (pas besoin d'être connecté)
router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProduct);

// Routes admin (authentifié + rôle admin)
router.post('/', authMiddleware, adminMiddleware, productController.createProduct);
router.put('/:id', authMiddleware, adminMiddleware, productController.updateProduct);
router.delete('/:id', authMiddleware, adminMiddleware, productController.deleteProduct);

module.exports = router;