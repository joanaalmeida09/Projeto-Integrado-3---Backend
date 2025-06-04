const { aluno_ex_aluno: ALUNO_EX_ALUNO } = require('../models'); // Destructure correctly — Sequelize model name is lowercase
const bcrypt = require('bcryptjs');
const controllers = {};

controllers.getAllAea = async (req, res) => {
    try {
        const aeas = await ALUNO_EX_ALUNO.findAll();
        res.status(200).json(aeas);
    } catch (error) {
        console.error('Error fetching aluno ex aluno:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
    }

controllers.getAea = async (req, res) => {
    const id_aluno = req.params.id;
    try {
        const aea = await ALUNO_EX_ALUNO.findByPk(id_aluno);
        if (aea) {
            res.status(200).json(aea);
        } else {
            res.status(404).json({ message: 'Aluno Ex Aluno not found' });
        }
    } catch (error) {
        console.error('Error fetching aluno ex aluno:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.createAea = async (req, res) => {
    const { user_id, email, password_hash, nome_user, concluido, cv_file_path } = req.body;
    const hashedPassword = bcrypt.hashSync(password_hash, 8); // Hash the password
    try {
        const newAea = await ALUNO_EX_ALUNO.create({ user_id, email, hashedPassword, nome_user, concluido, cv_file_path });
        res.status(201).json(newAea);
    } catch (error) {
        console.error('Error creating aluno ex aluno:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateAea = async (req, res) => {
    const aeaId = req.params.id;
    const { user_id, email, password_hash, nome_user, concluido, cv_file_path } = req.body;
    try {
        const aea = await ALUNO_EX_ALUNO.findByPk(aeaId);
        if (aea) {
            aea.user_id = user_id;
            aea.email = email;
            aea.password_hash = password_hash;
            aea.nome_user = nome_user;
            aea.concluido = concluido;
            aea.cv_file_path = cv_file_path;
            await aea.save();
            res.status(200).json(aea);
        } else {
            res.status(404).json({ message: 'Aluno Ex Aluno not found' });
        }
    } catch (error) {
        console.error('Error updating aluno ex aluno:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.deleteAea = async (req, res) => {
    const aeaId = req.params.id;
    try {
        const aea = await ALUNO_EX_ALUNO.findByPk(aeaId);
        if (aea) {
            await aea.destroy();
            res.status(204).send(); // No content
        } else {
            res.status(404).json({ message: 'Aluno Ex Aluno not found' });
        }
    } catch (error) {
        console.error('Error deleting aluno ex aluno:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports = controllers;

