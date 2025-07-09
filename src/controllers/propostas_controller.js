const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {
  const Proposta = sequelize.define('proposta', {
    id_proposta: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    use_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    id_tipoproposta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipoproposta',
        key: 'id_tipoproposta'
      }
    },
    id_tipocontrato: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipocontrato',
        key: 'id_tipocontrato'
      }
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    localtrabalho: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    descricao: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    contactoentrevista: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    photo_path: {
      type: DataTypes.STRING(300),
      allowNull: true
    },
    validada: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    prazo_candidatura: {
      type: DataTypes.DATE,
      allowNull: true
    },
    id_departamento: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    competencias_tecnicas: {
      type: DataTypes.STRING(500),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'proposta',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_proposta_fk",
        fields: [{ name: "use_user_id" }]
      },
      {
        name: "pk_proposta",
        unique: true,
        fields: [{ name: "id_proposta" }]
      },
      {
        name: "proposta_pk",
        unique: true,
        fields: [{ name: "id_proposta" }]
      },
      {
        name: "proposta_tipocontrato_fk",
        fields: [{ name: "id_tipocontrato" }]
      },
      {
        name: "proposta_tipoproposta_fk",
        fields: [{ name: "id_tipoproposta" }]
      },
      {
        name: "validarproposta_fk",
        fields: [{ name: "user_id" }]
      }
    ]
  });

  // ✅ Associações definidas dentro de .associate
  Proposta.associate = function(models) {
    Proposta.belongsToMany(models.competencias_soft_skills, {
      through: 'proposta_competencias',
      as: 'competencias',
      foreignKey: 'id_proposta',
      otherKey: 'id_competencia_skill'
    });

    Proposta.belongsTo(models.USER, {
      foreignKey: 'user_id',
      as: 'criador'
    });

    Proposta.belongsTo(models.departamentos, {
      foreignKey: 'id_departamento',
      as: 'departamento'
    });

    // Se quiseres também associar o aluno
    Proposta.belongsTo(models.USER, {
      foreignKey: 'use_user_id',
      as: 'aluno'
    });

    // Poderias adicionar tipoproposta e tipocontrato se quiseres expandir
  };

  return Proposta;
};
