const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('relationship_2', {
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
    tableName: 'relationship_2',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "pk_relationship_2",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "id_anos" },
        ]
      },
      {
        name: "relationship_2_pk",
        unique: true,
        fields: [
          { name: "id_curso" },
          { name: "id_anos" },
        ]
      },
      {
        name: "relationship_3_fk",
        fields: [
          { name: "id_curso" },
        ]
      },
      {
        name: "relationship_4_fk",
        fields: [
          { name: "id_anos" },
        ]
      },
    ]
  });
};
