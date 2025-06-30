const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('proposta_competencias', {
    id_competencia_skill: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'competencias_soft_skills',
        key: 'id_competencia_skill'
      }
    },
    id_proposta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'proposta',
        key: 'id_proposta'
      }
    }
  }, {
    sequelize,
    tableName: 'proposta_competencias',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_proposta_competencias",
        unique: true,
        fields: [
          { name: "id_competencia_skill" },
          { name: "id_proposta" },
        ]
      },
      {
        name: "proposta_competencias2_fk",
        fields: [
          { name: "id_proposta" },
        ]
      },
      {
        name: "proposta_competencias_fk",
        fields: [
          { name: "id_competencia_skill" },
        ]
      },
      {
        name: "proposta_competencias_pk",
        unique: true,
        fields: [
          { name: "id_competencia_skill" },
          { name: "id_proposta" },
        ]
      },
    ]
  });
};
