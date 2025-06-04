const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('aluno_ex_aluno', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    id_aluno: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    nome_user: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    concluido: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    cv_file_path: {
      type: DataTypes.STRING(300),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'aluno_ex_aluno',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_ex_aluno_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "inheritance_3_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "pk_aluno_ex_aluno",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
    ]
  });
};
