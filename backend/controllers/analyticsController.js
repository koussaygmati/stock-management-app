const Product = require('../models/Product');
const Transaction = require('../models/Transaction');
const { Sequelize } = require('sequelize');

exports.stockSummary = async (req, res) => {
  try {
    const products = await Product.findAll({
      attributes: ['id','name','quantity']
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.transactionSummary = async (req, res) => {
  try {
    const transactions = await Transaction.findAll({
      attributes: [
        'type',
        [Sequelize.fn('SUM', Sequelize.col('quantity')), 'totalQuantity']
      ],
      group: ['type']
    });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
