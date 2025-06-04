const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('relationship_3', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    id_aluno: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'aluno_ex_aluno',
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
    tableName: 'relationship_3',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_relationship_3",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
          { name: "id_areainteresse" },
        ]
      },
      {
        name: "relationship_3_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
          { name: "id_areainteresse" },
        ]
      },
      {
        name: "relationship_5_fk",
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "relationship_6_fk",
        fields: [
          { name: "id_areainteresse" },
        ]
      },
    ]
  });
};
