const { empresa: EMPRESA } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllEmpresas = async (req, res) => {
    try {
        const empresas = await EMPRESA.findAll();
        res.status(200).json(empresas);
    } catch (error) {
        console.error('Error fetching empresas:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getEmpresaById = async (req, res) => {
    const id_empresa = req.params.id;
    try {
        const empresa = await EMPRESA.findByPk(id_empresa);
        if (empresa) {
            res.status(200).json(empresa);
        } else {
            res.status(404).json({ message: 'Empresa not found' });
        }
    } catch (error) {
        console.error('Error fetching empresa:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
controllers.createEmpresa = async (req, res) => {
    const { NOME_EMPRESA, LOCALIZACAO, NIPC_EMPRESA, TELEFONEEMPRESA } = req.body;
    try {
        const newEmpresa = await EMPRESA.create({ NOME_EMPRESA, LOCALIZACAO, NIPC_EMPRESA, TELEFONEEMPRESA });
        res.status(201).json(newEmpresa);
    } catch (error) {
        console.error('Error creating empresa:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateEmpresa = async (req, res) => {
    const empresaId = req.params.id;
    const { NOME_EMPRESA, LOCALIZACAO, NIPC_EMPRESA, TELEFONEEMPRESA } = req.body;
    try {
        const empresa = await EMPRESA.findByPk(empresaId);
        if (empresa) {
            empresa.NOME_EMPRESA = NOME_EMPRESA;
            empresa.LOCALIZACAO = LOCALIZACAO;
            empresa.NIPC_EMPRESA = NIPC_EMPRESA;
            empresa.TELEFONEEMPRESA = TELEFONEEMPRESA;
            await empresa.save();
            res.status(200).json(empresa);
        } else {
            res.status(404).json({ message: 'Empresa not found' });
        }
    } catch (error) {
        console.error('Error updating empresa:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteEmpresa = async (req, res) => {
    const empresaId = req.params.id;
    try {
        const empresa = await EMPRESA.findByPk(empresaId);
        if (empresa) {
            await empresa.destroy();
            res.status(204).send(); // No content
        } else {
            res.status(404).json({ message: 'Empresa not found' });
        }
    } catch (error) {
        console.error('Error deleting empresa:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
module.exports = controllers;