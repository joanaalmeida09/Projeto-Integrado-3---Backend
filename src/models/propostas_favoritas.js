module.exports = (sequelize, DataTypes) => {
  const PropostasFavoritas = sequelize.define('propostas_favoritas', {
    id_favorito: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    use_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'USER',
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
    }
  }, {
    tableName: 'propostas_favoritas',
    timestamps: false
  });

  

  return PropostasFavoritas;
};
