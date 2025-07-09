module.exports = (sequelize, DataTypes) => {
  const Departamento = sequelize.define('departamentos', {
    id_departamento: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nome_departamento: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    tableName: 'departamentos',
    timestamps: false
  });

  Departamento.associate = (models) => {
    Departamento.hasMany(models.proposta, {
      foreignKey: 'id_departamento',
      as: 'propostas'
    });
  };

  return Departamento;
};
