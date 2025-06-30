const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('roles', {
    roleid: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nome_role: {
      type: DataTypes.STRING(300),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'roles',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_roles",
        unique: true,
        fields: [
          { name: "roleid" },
        ]
      },
      {
        name: "roles_pk",
        unique: true,
        fields: [
          { name: "roleid" },
        ]
      },
    ]
  });
};
