const initModels = require('./init-models');
const sequelize = require('../DB/db'); // your Sequelize instance

const models = initModels(sequelize);
module.exports = models;
