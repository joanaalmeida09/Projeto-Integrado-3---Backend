const Sequelize = require('sequelize');
module.exports = function(sequelize, DataTypes) {
  return sequelize.define('candidatura', {
    id_candidatura: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    id_aluno: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'aluno_ex_aluno',
        key: 'user_id'
      }
    },
    id_proposta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'proposta',
        key: 'id_proposta'
      }
    },
    prazo_candidatura: {
      type: DataTypes.DATEONLY,
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'candidatura',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "candidatura_pk",
        unique: true,
        fields: [
          { name: "id_candidatura" },
        ]
      },
      {
        name: "pk_candidatura",
        unique: true,
        fields: [
          { name: "id_candidatura" },
        ]
      },
      {
        name: "relationship_13_fk",
        fields: [
          { name: "id_proposta" },
        ]
      },
      {
        name: "relationship_14_fk",
        fields: [
          { name: "user_id" },
          { name: "id_aluno" },
        ]
      },
    ]
  });
};
