const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('empresa', {
    id_empresa: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nomeempresa: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    localizacao: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    nipc_empresa: {
      type: DataTypes.STRING(12),
      allowNull: false
    },
    telefoneempresa: {
      type: DataTypes.STRING(15),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'empresa',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "empresa_pk",
        unique: true,
        fields: [
          { name: "id_empresa" },
        ]
      },
      {
        name: "pk_empresa",
        unique: true,
        fields: [
          { name: "id_empresa" },
        ]
      },
    ]
  });
};
