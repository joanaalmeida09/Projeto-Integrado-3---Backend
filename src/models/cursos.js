const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('cursos', {
    id_curso: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nome_curso: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'cursos',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "cursos_pk",
        unique: true,
        fields: [
          { name: "id_curso" },
        ]
      },
      {
        name: "pk_cursos",
        unique: true,
        fields: [
          { name: "id_curso" },
        ]
      },
    ]
  });
};
