const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('areas_interesse', {
    id_areainteresse: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nome_areainteresse: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'areas_interesse',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "areas_interesse_pk",
        unique: true,
        fields: [
          { name: "id_areainteresse" },
        ]
      },
      {
        name: "pk_areas_interesse",
        unique: true,
        fields: [
          { name: "id_areainteresse" },
        ]
      },
    ]
  });
};
