const express = require('express');
const app = require('./app');
const sequelize = require('./config/db'); // <- corrige l'import ici

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true }) // crée/maj les tables automatiquement
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(err => console.error("❌ DB sync error:", err));
