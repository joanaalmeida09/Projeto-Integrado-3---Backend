const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('admin', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    admin_id: {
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
    }
  }, {
    sequelize,
    tableName: 'admin',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "admin_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "admin_id" },
        ]
      },
      {
        name: "inheritance_1_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "pk_admin",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "admin_id" },
        ]
      },
    ]
  });
};
