const { candidatura: CANDIDATURA } = require('../models'); // Destructure correctly — Sequelize model name is lowercase
const controllers = {};

controllers.getAllCandidaturas = async (req, res) => {
  try {
    const candidaturas = await CANDIDATURA.findAll();
    res.status(200).json(candidaturas);
  } catch (error) {
    console.error('Error fetching candidaturas:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

controllers.getCandidatura = async (req, res) => {
  const id_candidatura = req.params.id;
  try {
    const candidatura = await CANDIDATURA.findByPk(id_candidatura);
    if (candidatura) {
      res.status(200).json(candidatura);
    } else {
      res.status(404).json({ message: 'Candidatura not found' });
    }
  } catch (error) {
    console.error('Error fetching candidatura:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.createCandidatura = async (req, res) => {
  const { user_id, id_aluno, id_proposta, prazo_candidatura } = req.body;
  try {
    const newCandidatura = await CANDIDATURA.create({ user_id, id_aluno, id_proposta, prazo_candidatura });
    res.status(201).json(newCandidatura);
  } catch (error) {
    console.error('Error creating candidatura:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.updateCandidatura = async (req, res) => {
  const id_candidatura = req.params.id;
  const { user_id, id_aluno, id_proposta, prazo_candidatura } = req.body;
  try {
    const candidatura = await CANDIDATURA.findByPk(id_candidatura);
    if (candidatura) {
      candidatura.user_id = user_id;
      candidatura.id_aluno = id_aluno;
      candidatura.id_proposta = id_proposta;
      candidatura.prazo_candidatura = prazo_candidatura;
      await candidatura.save();
      res.status(200).json(candidatura);
    } else {
      res.status(404).json({ message: 'Candidatura not found' });
    }
  } catch (error) {
    console.error('Error updating candidatura:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
controllers.deleteCandidatura = async (req, res) => {
  const id_candidatura = req.params.id;
  try {
    const candidatura = await CANDIDATURA.findByPk(id_candidatura);
    if (candidatura) {
      await candidatura.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Candidatura not found' });
    }
  } catch (error) {
    console.error('Error deleting candidatura:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};
module.exports = controllers;