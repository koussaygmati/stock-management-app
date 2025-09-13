const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Supplier = sequelize.define('Supplier', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  contact: {  // stockera l'email
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'Suppliers',
  timestamps: true
});

module.exports = Supplier;
