const { notificacoes } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllNotificacoes = async (req, res) => {
    try {
        const notificacoes2 = await notificacoes.findAll();
        res.status(200).json(notificacoes2);
    } catch (error) {
        console.error('Error fetching notificacoes:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getNotificacaoById = async (req, res) => {
    const id_notificacao = req.params.id;
    try {
        const notificacao = await notificacoes.findByPk(id_notificacao);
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
    const { user_id, titulonotificacao, descricao, alvo_notificacao } = req.body;

    try {
        const newNotificacao = await notificacoes.create({
            user_id,
            titulonotificacao,
            descricao,
            alvo_notificacao
        });
        res.status(201).json(newNotificacao);
    } catch (error) {
        console.error('Erro ao criar notificação:', error);
        res.status(500).json({ message: 'Erro interno no servidor' });
    }
};

controllers.updateNotificacao = async (req, res) => {
    const notificacaoId = req.params.id;
    const { user_id, titulonotificacao, descricao, alvo_notificacao } = req.body;

    try {
        const notificacao = await notificacoes.findByPk(notificacaoId);
        if (notificacao) {
            notificacao.user_id = user_id;
            notificacao.titulonotificacao = titulonotificacao;
            notificacao.descricao = descricao;
            notificacao.alvo_notificacao = alvo_notificacao;

            await notificacao.save();
            res.status(200).json(notificacao);
        } else {
            res.status(404).json({ message: 'Notificação não encontrada' });
        }
    } catch (error) {
        console.error('Erro ao atualizar notificação:', error);
        res.status(500).json({ message: 'Erro interno no servidor' });
    }
};

controllers.deleteNotificacao = async (req, res) => {
    const notificacaoId = req.params.id;
    try {
        const notificacao = await notificacoes.findByPk(notificacaoId);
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

controllers.getNotificacoesPorUser = async (req, res) => {
    const user_id = req.params.user_id;

    try {
        const lista = await notificacoes.findAll({
            where: { user_id },
            order: [['id_notificacao', 'DESC']]
        });

        res.status(200).json(lista);
    } catch (err) {
        console.error('Erro ao buscar notificações:', err);
        res.status(500).json({ message: 'Erro interno no servidor' });
    }
};

module.exports = controllers;