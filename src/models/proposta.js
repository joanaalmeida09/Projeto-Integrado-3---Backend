// src/models/proposta.js
module.exports = (sequelize, DataTypes) => {
  const Proposta = sequelize.define('proposta', {
    id_proposta: { autoIncrement: true, type: DataTypes.INTEGER, allowNull: false, primaryKey: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'USER', key: 'user_id' } },
    use_user_id: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'USER', key: 'user_id' } },
    id_tipoproposta: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'tipoproposta', key: 'id_tipoproposta' } },
    id_tipocontrato: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'tipocontrato', key: 'id_tipocontrato' } },
    titulo: { type: DataTypes.STRING(255), allowNull: false },
    localtrabalho: { type: DataTypes.STRING(100), allowNull: false },
    descricao: { type: DataTypes.STRING(500), allowNull: false },
    contactoentrevista: { type: DataTypes.STRING(100), allowNull: false },
    photo_path: { type: DataTypes.STRING(300), allowNull: true },
    validada: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    prazo_candidatura: { type: DataTypes.DATE, allowNull: true },
    id_departamento: { type: DataTypes.INTEGER, allowNull: true },
    email: { type: DataTypes.STRING(255), allowNull: true },
    competencias_tecnicas: { type: DataTypes.STRING(500), allowNull: true },
    id_empresa: { type: DataTypes.INTEGER, allowNull: true, references: { model: 'empresa', key: 'id_empresa' } },
    is_hidden: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
  }, {
    sequelize,
    tableName: 'proposta',
    schema: 'public',
    timestamps: false,
    indexes: [
      { name: 'pk_proposta', unique: true, fields: [{ name: 'id_proposta' }] },
      { name: 'proposta_pk', unique: true, fields: [{ name: 'id_proposta' }] },
      { name: 'aluno_proposta_fk', fields: [{ name: 'use_user_id' }] },
      { name: 'validarproposta_fk', fields: [{ name: 'user_id' }] },
      { name: 'proposta_tipocontrato_fk', fields: [{ name: 'id_tipocontrato' }] },
      { name: 'proposta_tipoproposta_fk', fields: [{ name: 'id_tipoproposta' }] }
    ]
  });

  // ⚠️ MUITO IMPORTANTE: associações com onDelete CASCADE + hooks:true
  Proposta.associate = (models) => {
    // Ajusta os nomes conforme os teus models/tabelas reais
    if (models.favorito) {
      Proposta.hasMany(models.favorito, {
        foreignKey: 'id_proposta',
        onDelete: 'CASCADE',
        hooks: true,
      });
      models.favorito.belongsTo(Proposta, { foreignKey: 'id_proposta' });
    }

    if (models.candidatura) {
      Proposta.hasMany(models.candidatura, {
        foreignKey: 'id_proposta',
        onDelete: 'CASCADE',
        hooks: true,
      });
      models.candidatura.belongsTo(Proposta, { foreignKey: 'id_proposta' });
    }

    if (models.proposta_softskill) {
      Proposta.hasMany(models.proposta_softskill, {
        foreignKey: 'id_proposta',
        onDelete: 'CASCADE',
        hooks: true,
      });
      models.proposta_softskill.belongsTo(Proposta, { foreignKey: 'id_proposta' });
    }

    // Se tiveres mais tabelas que referenciam proposta, adiciona aqui da mesma forma
  };

  return Proposta;
};
