const { Product, Category, Supplier } = require('../models');

// ✅ Créer un produit
exports.createProduct = async (req, res) => {
  try {
    const { name, categoryId, supplierId, quantity, price } = req.body;
    const product = await Product.create({
      name,
      categoryId,
      supplierId,
      quantity,
      price
    });
    res.status(201).json(product);
  } catch (err) {
    console.error("❌ ERROR createProduct:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Récupérer tous les produits
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: Category, attributes: ['id', 'name'] },
        { model: Supplier, attributes: ['id', 'name', 'contact'] }
      ]
    });
    res.json(products);
  } catch (err) {
    console.error("❌ ERROR getProducts:", err);
    res.status(500).json({ message: err.message });
  }
};
