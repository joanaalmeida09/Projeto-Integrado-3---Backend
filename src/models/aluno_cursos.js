const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('aluno_cursos', {
    id_curso: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'cursos',
        key: 'id_curso'
      }
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    }
  }, {
    sequelize,
    tableName: 'aluno_cursos',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_cursos2_fk",
        fields: [
          { name: "user_id" },
        ]
      },
      {
        name: "aluno_cursos_fk",
        fields: [
          { name: "id_curso" },
        ]
      },
      {
        name: "aluno_cursos_pk",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "user_id" },
        ]
      },
      {
        name: "pk_aluno_cursos",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "user_id" },
        ]
      },
    ]
  });
};
