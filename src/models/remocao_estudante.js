const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('remocao_estudante', {
    id_remocao: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    adm_user_id: {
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
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    id_aluno: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    validacao_remocao: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'remocao_estudante',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pede_remocao_fk",
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "pk_remocao_estudante",
        unique: true,
        fields: [
          { name: "id_remocao" },
        ]
      },
      {
        name: "remocao_estudante_pk",
        unique: true,
        fields: [
          { name: "id_remocao" },
        ]
      },
      {
        name: "valida_remocao_fk",
        fields: [
          { name: "adm_user_id" },
          { name: "id_gestor_admin" },
        ]
      },
    ]
  });
};
