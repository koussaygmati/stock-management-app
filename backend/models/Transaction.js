const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = require('./Product');

const Transaction = sequelize.define('Transaction', {
  type: { type: DataTypes.ENUM('in','out'), allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, {
  tableName: 'Transactions'
});

// Relation avec Product
Transaction.belongsTo(Product, { foreignKey: 'productId' });

module.exports = Transaction;
