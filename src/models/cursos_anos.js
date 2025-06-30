const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('cursos_anos', {
    id_curso: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'cursos',
        key: 'id_curso'
      }
    },
    id_anos: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'anos_curso',
        key: 'id_anos'
      }
    }
  }, {
    sequelize,
    tableName: 'cursos_anos',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "cursos_anos2_fk",
        fields: [
          { name: "id_anos" },
        ]
      },
      {
        name: "cursos_anos_fk",
        fields: [
          { name: "id_curso" },
        ]
      },
      {
        name: "cursos_anos_pk",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "id_anos" },
        ]
      },
      {
        name: "pk_cursos_anos",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "id_anos" },
        ]
      },
    ]
  });
};
