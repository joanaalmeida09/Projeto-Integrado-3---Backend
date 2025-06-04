const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('proposta', {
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
        model: 'admin_gestor_departamentos',
        key: 'user_id'
      }
    },
    id_gestor_admin: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'admin_gestor_departamentos',
        key: 'user_id'
      }
    },
    id_empresa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'empresa',
        key: 'id_empresa'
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
    validada: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'proposta',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_proposta",
        unique: true,
        fields: [
          { name: "id_proposta" },
        ]
      },
      {
        name: "proposta_pk",
        unique: true,
        fields: [
          { name: "id_proposta" },
        ]
      },
      {
        name: "relationship_11_fk",
        fields: [
          { name: "id_tipoproposta" },
        ]
      },
      {
        name: "relationship_12_fk",
        fields: [
          { name: "id_tipocontrato" },
        ]
      },
      {
        name: "relationship_15_fk",
        fields: [
          { name: "id_empresa" },
        ]
      },
      {
        name: "validarproposta_fk",
        fields: [
          { name: "user_id" },
          { name: "id_gestor_admin" },
        ]
      },
    ]
  });
};
