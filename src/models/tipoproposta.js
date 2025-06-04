const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('tipoproposta', {
    id_tipoproposta: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nometipoproposta: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'tipoproposta',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_tipoproposta",
        unique: true,
        fields: [
          { name: "id_tipoproposta" },
        ]
      },
      {
        name: "tipoproposta_pk",
        unique: true,
        fields: [
          { name: "id_tipoproposta" },
        ]
      },
    ]
  });
};
