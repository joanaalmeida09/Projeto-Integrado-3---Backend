const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('notificacoes', {
    id_notificacao: {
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
    titulonotificacao: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    descricao: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    alvo_notificacao: {
      type: DataTypes.STRING(100),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'notificacoes',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "notificacoes_pk",
        unique: true,
        fields: [
          { name: "id_notificacao" },
        ]
      },
      {
        name: "pk_notificacoes",
        unique: true,
        fields: [
          { name: "id_notificacao" },
        ]
      },
      {
        name: "relationship_16_fk",
        fields: [
          { name: "user_id" },
          { name: "id_gestor_admin" },
        ]
      },
    ]
  });
};
