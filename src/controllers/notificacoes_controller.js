const { notificacoes } = require('../models');

const controllers = {};

// GET /notificacoes
controllers.getAllNotificacoes = async (_req, res) => {
  try {
    const lista = await notificacoes.findAll({ order: [['createdAt', 'DESC']] });
    res.status(200).json(lista);
  } catch (error) {
    console.error('Error fetching notificacoes:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET /notificacoes/:id
controllers.getNotificacaoById = async (req, res) => {
  try {
    const notif = await notificacoes.findByPk(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificacao not found' });
    res.status(200).json(notif);
  } catch (error) {
    console.error('Error fetching notificacao:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// POST /notificacoes
controllers.createNotificacao = async (req, res) => {
  const { user_id, titulonotificacao, descricao, alvo_notificacao, status } = req.body;
  try {
    if (!user_id || !titulonotificacao || !descricao || !alvo_notificacao) {
      return res.status(400).json({ message: 'Campos obrigatórios em falta.' });
    }
    const newNotif = await notificacoes.create({
      user_id,
      titulonotificacao,
      descricao,
      alvo_notificacao,
      status: status || 'UNREAD',
    });
    res.status(201).json(newNotif);
  } catch (error) {
    console.error('Erro ao criar notificação:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// PUT /notificacoes/:id
controllers.updateNotificacao = async (req, res) => {
  const { id } = req.params;
  const { user_id, titulonotificacao, descricao, alvo_notificacao, status, lida_em } = req.body;
  try {
    const notif = await notificacoes.findByPk(id);
    if (!notif) return res.status(404).json({ message: 'Notificação não encontrada' });

    await notif.update({
      user_id: user_id ?? notif.user_id,
      titulonotificacao: titulonotificacao ?? notif.titulonotificacao,
      descricao: descricao ?? notif.descricao,
      alvo_notificacao: alvo_notificacao ?? notif.alvo_notificacao,
      status: status ?? notif.status,
      lida_em: lida_em ?? notif.lida_em,
    });

    res.status(200).json(notif);
  } catch (error) {
    console.error('Erro ao atualizar notificação:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// DELETE /notificacoes/:id
controllers.deleteNotificacao = async (req, res) => {
  try {
    const notif = await notificacoes.findByPk(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificacao not found' });
    await notif.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting notificacao:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET /notificacoes/user/:user_id
controllers.getNotificacoesPorUser = async (req, res) => {
  try {
    const lista = await notificacoes.findAll({
      where: { user_id: req.params.user_id },
      order: [['createdAt', 'DESC']]
    });
    res.status(200).json(lista);
  } catch (err) {
    console.error('Erro ao buscar notificações:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// GET /notificacoes/user/:user_id/unread-count
controllers.getUnreadCountByUser = async (req, res) => {
  try {
    const total = await notificacoes.count({ where: { user_id: req.params.user_id, status: 'UNREAD' } });
    res.status(200).json({ total });
  } catch (err) {
    console.error('Erro ao contar não lidas:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// PATCH /notificacoes/:id/read
controllers.markAsRead = async (req, res) => {
  try {
    const notif = await notificacoes.findByPk(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificação não encontrada' });

    await notif.update({ status: 'READ', lida_em: new Date() });
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Erro ao marcar como lida:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// PATCH /notificacoes/user/:user_id/read-all
controllers.markAllAsReadByUser = async (req, res) => {
  try {
    const [count] = await notificacoes.update(
      { status: 'READ', lida_em: new Date() },
      { where: { user_id: req.params.user_id, status: 'UNREAD' } }
    );
    res.status(200).json({ updated: count });
  } catch (err) {
    console.error('Erro ao marcar todas como lidas:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

module.exports = controllers;
