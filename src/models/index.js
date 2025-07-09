const initModels = require('./init-models');
const sequelize = require('../DB/db'); // tua instância do Sequelize

const models = initModels(sequelize);

// ✅ Chamar associações (se definidas)
Object.values(models).forEach((model) => {
  if (typeof model.associate === 'function') {
    model.associate(models);
  }
});

module.exports = models;
