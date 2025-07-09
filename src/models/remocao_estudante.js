const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('remocao_estudante', {
    id_remocao: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true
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
      allowNull: true,
      references: {
        model: 'USER',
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
          { name: "use_user_id" },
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
          { name: "user_id" },
        ]
      },
    ]
  });
};
