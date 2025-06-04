const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('admin_gestor_departamentos', {
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    id_gestor_admin: {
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
    tableName: 'admin_gestor_departamentos',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "admin_gestor_departamentos_pk",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_gestor_admin" },
        ]
      },
      {
        name: "inheritance_2_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "pk_admin_gestor_departamentos",
        unique: true,
        fields: [
          { name: "user_id" },
          { name: "id_gestor_admin" },
        ]
      },
    ]
  });
};
