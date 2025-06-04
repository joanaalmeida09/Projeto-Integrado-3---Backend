const { notificacoes: NOTIFICACOES } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllNotificacoes = async (req, res) => {
    try {
        const notificacoes = await NOTIFICACOES.findAll();
        res.status(200).json(notificacoes);
    } catch (error) {
        console.error('Error fetching notificacoes:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getNotificacaoById = async (req, res) => {
    const id_notificacao = req.params.id;
    try {
        const notificacao = await NOTIFICACOES.findByPk(id_notificacao);
        if (notificacao) {
            res.status(200).json(notificacao);
        } else {
            res.status(404).json({ message: 'Notificacao not found' });
        }
    } catch (error) {
        console.error('Error fetching notificacao:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
controllers.createNotificacao = async (req, res) => {
    const {USER_ID, ID_GESTOR_ADMIN, TITULONOTIFICACAO, DESCRICAO, ALVO_NOTIFICACAO } = req.body;
    try {
        const newNotificacao = await NOTIFICACOES.create({ USER_ID, ID_GESTOR_ADMIN, TITULONOTIFICACAO, DESCRICAO, ALVO_NOTIFICACAO });
        res.status(201).json(newNotificacao);
    } catch (error) {
        console.error('Error creating notificacao:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateNotificacao = async (req, res) => {
    const notificacaoId = req.params.id;
    const { USER_ID, ID_GESTOR_ADMIN, TITULONOTIFICACAO, DESCRICAO, ALVO_NOTIFICACAO } = req.body;
    try {
        const notificacao = await NOTIFICACOES.findByPk(notificacaoId);
        if (notificacao) {
            notificacao.USER_ID = USER_ID;
            notificacao.ID_GESTOR_ADMIN = ID_GESTOR_ADMIN;
            notificacao.TITULONOTIFICACAO = TITULONOTIFICACAO;
            notificacao.DESCRICAO = DESCRICAO;
            notificacao.ALVO_NOTIFICACAO = ALVO_NOTIFICACAO;
            await notificacao.save();
            res.status(200).json(notificacao);
        } else {
            res.status(404).json({ message: 'Notificacao not found' });
        }
    } catch (error) {
        console.error('Error updating notificacao:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteNotificacao = async (req, res) => {
    const notificacaoId = req.params.id;
    try {
        const notificacao = await NOTIFICACOES.findByPk(notificacaoId);
        if (notificacao) {
            await notificacao.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Notificacao not found' });
        }
    } catch (error) {
        console.error('Error deleting notificacao:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports = controllers;