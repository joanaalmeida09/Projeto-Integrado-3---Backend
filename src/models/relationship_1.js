const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('relationship_1', {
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
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    id_aluno: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    }
  }, {
    sequelize,
    tableName: 'relationship_1',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_relationship_1",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "relationship_1_fk",
        fields: [
          { name: "id_curso" },
        ]
      },
      {
        name: "relationship_1_pk",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
      {
        name: "relationship_2_fk",
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
    ]
  });
};
