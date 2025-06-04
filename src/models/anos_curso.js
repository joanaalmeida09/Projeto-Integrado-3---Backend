const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('anos_curso', {
    id_anos: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    ano: {
      type: DataTypes.STRING(20),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'anos_curso',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "anos_curso_pk",
        unique: true,
        fields: [
          { name: "id_anos" },
        ]
      },
      {
        name: "pk_anos_curso",
        unique: true,
        fields: [
          { name: "id_anos" },
        ]
      },
    ]
  });
};
