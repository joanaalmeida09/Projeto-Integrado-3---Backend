module.exports = function (sequelize, DataTypes) {
  return sequelize.define('notificacoes', {
    id_notificacao: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'USER', key: 'user_id' }
    },
    titulonotificacao: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    descricao: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    alvo_notificacao: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('UNREAD', 'READ'),
      allowNull: false,
      defaultValue: 'UNREAD'
    },
    lida_em: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'notificacoes',
    schema: 'public',
    timestamps: true, // createdAt/updatedAt
    indexes: [
      { name: 'criarnotificacoes_fk', fields: [{ name: 'user_id' }] },
      { name: 'notificacoes_pk', unique: true, fields: [{ name: 'id_notificacao' }] },
      { name: 'pk_notificacoes', unique: true, fields: [{ name: 'id_notificacao' }] },
      { name: 'idx_notif_user_status', fields: ['user_id', 'status'] }
    ]
  });
};
