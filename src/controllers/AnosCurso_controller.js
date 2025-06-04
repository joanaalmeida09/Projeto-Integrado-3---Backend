const { anos_curso: ANOS_CURSO } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllAnosCurso = async (req, res) => {
    try {
        const anosCurso = await ANOS_CURSO.findAll();
        res.status(200).json(anosCurso);
    } catch (error) {
        console.error('Error fetching anos curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getAnosCurso = async (req, res) => {
    const id_anos = req.params.id;
    try {
        const anosCurso = await ANOS_CURSO.findByPk(id_anos);
        if (anosCurso) {
            res.status(200).json(anosCurso);
        } else {
            res.status(404).json({ message: 'Anos Curso not found' });
        }
    } catch (error) {
        console.error('Error fetching anos curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.createAnosCurso = async (req, res) => {
    const { ANO} = req.body;
    try {
        const newAnosCurso = await ANOS_CURSO.create({ ANO });
        res.status(201).json(newAnosCurso);
    } catch (error) {
        console.error('Error creating anos curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateAnosCurso = async (req, res) => {
    const anosCursoId = req.params.id;
    const { ANO } = req.body;
    try {
        const anosCurso = await ANOS_CURSO.findByPk(anosCursoId);
        if (anosCurso) {
            anosCurso.ANO = ANO;
            await anosCurso.save();
            res.status(200).json(anosCurso);
        } else {
            res.status(404).json({ message: 'Anos Curso not found' });
        }
    } catch (error) {
        console.error('Error updating anos curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteAnosCurso = async (req, res) => {
    const anosCursoId = req.params.id;
    try {
        const anosCurso = await ANOS_CURSO.findByPk(anosCursoId);
        if (anosCurso) {
            await anosCurso.destroy();
            res.status(204).send(); // No content
        } else {
            res.status(404).json({ message: 'Anos Curso not found' });
        }
    } catch (error) {
        console.error('Error deleting anos curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
module.exports = controllers;

