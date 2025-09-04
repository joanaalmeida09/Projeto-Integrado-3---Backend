// src/controllers/notificacoes_controller.js
const { Op } = require('sequelize');
const { notificacoes } = require('../models');

const controllers = {};

const posInt = (v, def) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= 0 ? n : def;
};

// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
// GET /notificacoes/:id
controllers.getNotificacaoById = async (req, res) => {
  try {
    const notif = await notificacoes.findByPk(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificação não encontrada' });
    res.status(200).json(notif);
  } catch (error) {
    console.error('Error fetching notificacao:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
// DELETE /notificacoes/:id
controllers.deleteNotificacao = async (req, res) => {
  try {
    const notif = await notificacoes.findByPk(req.params.id);
    if (!notif) return res.status(404).json({ message: 'Notificação não encontrada' });
    await notif.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting notificacao:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// ------------------------------------------------------------------
// GET /notificacoes/user/:user_id
// Filtros: ?alvo=GESTOR_LOG&status=UNREAD&limit=50&offset=0&q=txt&from=2025-09-02T00:00:00.000Z
controllers.getNotificacoesPorUser = async (req, res) => {
  try {
    const user_id = Number(req.params.user_id);
    const alvo = (req.query.alvo || '').trim();
    const status = (req.query.status || '').toUpperCase().trim();
    const q = (req.query.q || '').trim();
    const limit = posInt(req.query.limit, 100);
    const offset = posInt(req.query.offset, 0);
    const fromRaw = (req.query.from || '').trim();

    const where = { user_id };

    if (alvo) where.alvo_notificacao = alvo;
    if (status === 'UNREAD' || status === 'READ') where.status = status;

    if (q) {
      where[Op.or] = [
        { titulonotificacao: { [Op.iLike]: `%${q}%` } },
        { descricao:         { [Op.iLike]: `%${q}%` } },
      ];
    }

    // filtro por data (>= from)
    if (fromRaw) {
      const d = new Date(fromRaw);
      if (!isNaN(d.getTime())) {
        where.createdAt = { ...(where.createdAt || {}), [Op.gte]: d };
      }
    }

    const lista = await notificacoes.findAll({
      where,
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    res.status(200).json(lista);
  } catch (err) {
    console.error('Erro ao buscar notificações:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// ------------------------------------------------------------------
// GET /notificacoes/user/:user_id/unread-count
controllers.getUnreadCountByUser = async (req, res) => {
  try {
    const total = await notificacoes.count({
      where: { user_id: req.params.user_id, status: 'UNREAD' }
    });
    res.status(200).json({ total });
  } catch (err) {
    console.error('Erro ao contar não lidas:', err);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// ------------------------------------------------------------------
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

// ------------------------------------------------------------------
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
