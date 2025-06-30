const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('aluno_areasinteresse', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    id_areainteresse: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'areas_interesse',
        key: 'id_areainteresse'
      }
    }
  }, {
    sequelize,
    tableName: 'aluno_areasinteresse',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_areasinteresse2_fk",
        fields: [
          { name: "id_areainteresse" },
        ]
      },
      {
        name: "aluno_areasinteresse_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "aluno_areasinteresse_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_areainteresse" },
        ]
      },
      {
        name: "pk_aluno_areasinteresse",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_areainteresse" },
        ]
      },
    ]
  });
};
