const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('aluno_competencias', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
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
    tableName: 'aluno_competencias',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_competencias2_fk",
        fields: [
          { name: "id_competencia_skill" },
        ]
      },
      {
        name: "aluno_competencias_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "aluno_competencias_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_competencia_skill" },
        ]
      },
      {
        name: "pk_aluno_competencias",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_competencia_skill" },
        ]
      },
    ]
  });
};
