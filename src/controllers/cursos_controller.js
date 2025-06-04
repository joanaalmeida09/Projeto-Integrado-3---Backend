const { cursos: CURSOS } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllCursos = async (req, res) => {
    try {
        const cursos = await CURSOS.findAll();
        res.status(200).json(cursos);
    } catch (error) {
        console.error('Error fetching cursos:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getCursoById = async (req, res) => {
    const id_curso = req.params.id;
    try {
        const curso = await CURSOS.findByPk(id_curso);
        if (curso) {
            res.status(200).json(curso);
        } else {
            res.status(404).json({ message: 'Curso not found' });
        }
    } catch (error) {
        console.error('Error fetching curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.createCurso = async (req, res) => {
    const { NOME_CURSO } = req.body;
    try {
        const newCurso = await CURSOS.create({ NOME_CURSO });
        res.status(201).json(newCurso);
    } catch (error) {
        console.error('Error creating curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateCurso = async (req, res) => {
    const cursoId = req.params.id;
    const { NOME_CURSO } = req.body;
    try {
        const curso = await CURSOS.findByPk(cursoId);
        if (curso) {
            curso.NOME_CURSO = NOME_CURSO;
            await curso.save();
            res.status(200).json(curso);
        } else {
            res.status(404).json({ message: 'Curso not found' });
        }
    } catch (error) {
        console.error('Error updating curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteCurso = async (req, res) => {
    const cursoId = req.params.id;
    try {
        const curso = await CURSOS.findByPk(cursoId);
        if (curso) {
            await curso.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Curso not found' });
        }
    } catch (error) {
        console.error('Error deleting curso:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}
module.exports = controllers;