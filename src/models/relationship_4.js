const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('relationship_4', {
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
    id_competencia_skill: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'competencias_soft_skills',
        key: 'id_competencia_skill'
      }
    }
  }, {
    sequelize,
    tableName: 'relationship_4',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_relationship_4",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
          { name: "id_competencia_skill" },
        ]
      },
      {
        name: "relationship_4_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
          { name: "id_competencia_skill" },
        ]
      },
      {
        name: "relationship_7_fk",
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "relationship_8_fk",
        fields: [
          { name: "id_competencia_skill" },
        ]
      },
    ]
  });
};
