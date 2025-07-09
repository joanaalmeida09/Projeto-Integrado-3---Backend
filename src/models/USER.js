const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('USER', {
    user_id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    roleid: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'roles',
        key: 'roleid'
      }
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
    Idade: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    Contacto: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    profile_pic: {
      type: DataTypes.STRING(300),
      allowNull: true
    },
  }, {
    sequelize,
    tableName: 'USER',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_user",
        unique: true,
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "user_pk",
        unique: true,
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "user_roles_fk",
        fields: [
          { name: "roleid" },
        ]
      },
    ]
  });
};
