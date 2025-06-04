const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('relationship_5', {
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
    tableName: 'relationship_5',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_relationship_5",
        unique: true,
        fields: [
          { name: "id_competencia_skill" },
          { name: "id_proposta" },
        ]
      },
      {
        name: "relationship_10_fk",
        fields: [
          { name: "id_proposta" },
        ]
      },
      {
        name: "relationship_5_pk",
        unique: true,
        fields: [
          { name: "id_competencia_skill" },
          { name: "id_proposta" },
        ]
      },
      {
        name: "relationship_9_fk",
        fields: [
          { name: "id_competencia_skill" },
        ]
      },
    ]
  });
};
