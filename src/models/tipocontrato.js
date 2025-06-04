const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tipocontrato', {
    id_tipocontrato: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    tipocontrato: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'tipocontrato',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_tipocontrato",
        unique: true,
        fields: [
          { name: "id_tipocontrato" },
        ]
      },
      {
        name: "tipocontrato_pk",
        unique: true,
        fields: [
          { name: "id_tipocontrato" },
        ]
      },
    ]
  });
};
