// src/models/index.js
const initModels = require('./init-models');
const sequelize = require('../DB/db');

const models = initModels(sequelize);

// Se algum model tiver model.associate = fn, chama (ok manter)
Object.values(models).forEach((model) => {
  if (typeof model.associate === 'function') {
    model.associate(models);
  }
});

module.exports = models;
