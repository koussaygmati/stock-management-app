const Transaction = require('../models/Transaction');
const Product = require('../models/Product');

exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      include: [{ model: Product, attributes: ['id', 'name'] }],
      order: [['date', 'DESC']]
    });
    res.json(transactions);
  } catch (err) {
    console.error("❌ Error getAllTransactions:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.createTransaction = async (req, res) => {
  try {
    let { productId, quantity, type } = req.body;

    productId = parseInt(productId);
    quantity = parseInt(quantity);

    if (!productId || !type || !quantity) {
      return res.status(400).json({ message: 'Product ID, quantity, and type are required' });
    }

    const product = await Product.findByPk(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Vérifier stock si sortie
    if (type === 'out' && product.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }

    // Mettre à jour le stock
    product.quantity = type === 'in'
      ? product.quantity + quantity
      : product.quantity - quantity;
    await product.save();

    // Créer la transaction
    const transaction = await Transaction.create({ productId, quantity, type });
    res.status(201).json(transaction);

  } catch (err) {
    console.error("❌ Error createTransaction:", err);
    res.status(500).json({ message: err.message });
  }
};
