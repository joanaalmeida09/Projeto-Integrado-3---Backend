const { proposta: PROPOSTA } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllPropostas = async (req, res) => {
    try {
        const propostas = await PROPOSTA.findAll();
        res.status(200).json(propostas);
    } catch (error) {
        console.error('Error fetching propostas:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getPropostaById = async (req, res) => {
    const id_proposta = req.params.id;
    try {
        const proposta = await PROPOSTA.findByPk(id_proposta);
        if (proposta) {
            res.status(200).json(proposta);
        } else {
            res.status(404).json({ message: 'Proposta not found' });
        }
    } catch (error) {
        console.error('Error fetching proposta:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.createProposta = async (req, res) => {
    const { USER_ID, ID_GESTOR_ADMIN,ID_EMPRESA,ID_TIPOPROPOSTA,  ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA } = req.body;
    try {
        const newProposta = await PROPOSTA.create({ USER_ID, ID_GESTOR_ADMIN,ID_EMPRESA,ID_TIPOPROPOSTA,  ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA });
        res.status(201).json(newProposta);
    } catch (error) {
        console.error('Error creating proposta:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateProposta = async (req, res) => {
    const id_proposta = req.params.id;
    const { USER_ID, ID_GESTOR_ADMIN,ID_EMPRESA,ID_TIPOPROPOSTA,  ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA } = req.body;
    try {
        const proposta = await PROPOSTA.findByPk(id_proposta);
        if (proposta) {
            await proposta.update({ USER_ID, ID_GESTOR_ADMIN,ID_EMPRESA,ID_TIPOPROPOSTA,  ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA });
            res.status(200).json(proposta);
        } else {
            res.status(404).json({ message: 'Proposta not found' });
        }
    } catch (error) {
        console.error('Error updating proposta:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
controllers.deleteProposta = async (req, res) => {
    const id_proposta = req.params.id;
    try {
        const proposta = await PROPOSTA.findByPk(id_proposta);
        if (proposta) {
            await proposta.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Proposta not found' });
        }
    } catch (error) {
        console.error('Error deleting proposta:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports = controllers;
    