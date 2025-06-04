const { areas_interesse: AREAS_INTERESSE } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllAreasInteresse = async (req, res) => {
    try {
        const areasInteresse = await AREAS_INTERESSE.findAll();
        res.status(200).json(areasInteresse);
    } catch (error) {
        console.error('Error fetching areas de interesse:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getAreasInteresse = async (req, res) => {
    const id_areainteresse = req.params.id;
    try {
        const areasInteresse = await AREAS_INTERESSE.findByPk(id_areainteresse);
        if (areasInteresse) {
            res.status(200).json(areasInteresse);
        } else {
            res.status(404).json({ message: 'Area de Interesse not found' });
        }
    } catch (error) {
        console.error('Error fetching area de interesse:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.createAreasInteresse = async (req, res) => {
    const { NOME_AREAINTERESSE } = req.body;
    try {
        const newAreaInteresse = await AREAS_INTERESSE.create({ NOME_AREAINTERESSE });
        res.status(201).json(newAreaInteresse);
    } catch (error) {
        console.error('Error creating area de interesse:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateAreasInteresse = async (req, res) => {
    const areasInteresseId = req.params.id;
    const { NOME_AREAINTERESSE } = req.body;
    try {
        const areasInteresse = await AREAS_INTERESSE.findByPk(areasInteresseId);
        if (areasInteresse) {
            areasInteresse.NOME_AREAINTERESSE = NOME_AREAINTERESSE;
            await areasInteresse.save();
            res.status(200).json(areasInteresse);
        } else {
            res.status(404).json({ message: 'Area de Interesse not found' });
        }
    } catch (error) {
        console.error('Error updating area de interesse:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteAreasInteresse = async (req, res) => {
    const areasInteresseId = req.params.id;
    try {
        const areasInteresse = await AREAS_INTERESSE.findByPk(areasInteresseId);
        if (areasInteresse) {
            await areasInteresse.destroy();
            res.status(204).send(); // No content
        } else {
            res.status(404).json({ message: 'Area de Interesse not found' });
        }
    } catch (error) {
        console.error('Error deleting area de interesse:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
module.exports = controllers;