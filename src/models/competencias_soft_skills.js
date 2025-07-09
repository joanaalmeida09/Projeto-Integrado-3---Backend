const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  const CompetenciasSoftSkills = sequelize.define('competencias_soft_skills', {
    id_competencia_skill: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    competencia_skill: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    nome_competencia_skill: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    desc_competencia_skill: {
      type: DataTypes.STRING(500),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'competencias_soft_skills',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "competencias_soft_skills_pk",
        unique: true,
        fields: [{ name: "id_competencia_skill" }]
      },
      {
        name: "pk_competencias_soft_skills",
        unique: true,
        fields: [{ name: "id_competencia_skill" }]
      }
    ]
  });

  // ✅ Associação Many-to-Many com alias ÚNICO
  CompetenciasSoftSkills.associate = function(models) {
    CompetenciasSoftSkills.belongsToMany(models.proposta, {
      through: 'proposta_competencias',
      as: 'propostas_softskills', // <--- ALTERADO AQUI!
      foreignKey: 'id_competencia_skill',
      otherKey: 'id_proposta'
    });
  };

  return CompetenciasSoftSkills;
};
