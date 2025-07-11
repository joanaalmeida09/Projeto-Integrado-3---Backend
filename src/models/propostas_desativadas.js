module.exports = (sequelize, DataTypes) => {
  const PropostaDesativada = sequelize.define("PropostaDesativada", {
    id_proposta: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    id_empresa: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    data_desativacao: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: "propostas_desativadas", // <-- Nome exato da tabela na BD
    timestamps: false                  // <-- se não estás a usar createdAt / updatedAt
  });

  return PropostaDesativada;
};
