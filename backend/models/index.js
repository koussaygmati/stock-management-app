const Category = require('./Category');
const Product = require('./Product');
const Supplier = require('./Supplier');
const Transaction = require('./Transaction');
const User = require('./User');

// Relations
Category.hasMany(Product, { foreignKey: 'categoryId' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

Supplier.hasMany(Product, { foreignKey: 'supplierId' });
Product.belongsTo(Supplier, { foreignKey: 'supplierId' });

Product.hasMany(Transaction, { foreignKey: 'productId' });
Transaction.belongsTo(Product, { foreignKey: 'productId' });

module.exports = { Category, Product, Supplier, Transaction, User };
