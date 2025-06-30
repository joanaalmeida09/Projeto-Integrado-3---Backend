const { aluno_competencias } = require('../models');
const { Op } = require('sequelize');

const controllers = {};

// GET all relationships
controllers.getAllAlunoCompetencia = async (req, res) => {
  try {
    const relationships = await aluno_competencias.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET by ID and type (user, aluno, competencia)
controllers.getCurso_AlunoCompetencia = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;

  let where = {};

  if (type === 'user') {
    where = { USER_ID: id };
  } else if (type === 'aluno') {
    where = { ID_ALUNO: id };
  } else if (type === 'competencia') {
    where = { ID_COMPETENCIA_SKILL: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user", "aluno", or "competencia".' });
  }

  try {
    const relationships = await aluno_competencias.findAll({ where });
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching by type:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// POST create relationship
controllers.createAlunoCompetencia = async (req, res) => {
  const { USER_ID, ID_ALUNO, ID_COMPETENCIA_SKILL } = req.body;

  try {
    const newRelationship = await aluno_competencias.create({ USER_ID, ID_ALUNO, ID_COMPETENCIA_SKILL });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// PUT update relationship by single identifier (user, aluno, competencia)
controllers.updateAlunoCompetencia = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  const { USER_ID, ID_ALUNO, ID_COMPETENCIA_SKILL } = req.body;

  let where = {};

  if (type === 'user') {
    where = { USER_ID: id };
  } else if (type === 'aluno') {
    where = { ID_ALUNO: id };
  } else if (type === 'competencia') {
    where = { ID_COMPETENCIA_SKILL: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user", "aluno", or "competencia".' });
  }

  try {
    const [updatedCount] = await aluno_competencias.update(
      { USER_ID, ID_ALUNO, ID_COMPETENCIA_SKILL },
      { where }
    );

    if (updatedCount > 0) {
      res.status(200).json({ message: 'Relationship updated successfully' });
    } else {
      res.status(404).json({ message: 'Relationship not found for the given criteria' });
    }
  } catch (error) {
    console.error('Error updating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// DELETE by any one of the keys
controllers.deleteAlunoCompetencia = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedCount = await aluno_competencias.destroy({
      where: {
        [Op.or]: [
          { USER_ID: id },
          { ID_ALUNO: id },
          { ID_COMPETENCIA_SKILL: id }
        ]
      }
    });

    if (deletedCount > 0) {
      res.status(200).json({ message: 'Relationship deleted successfully' });
    } else {
      res.status(404).json({ message: 'Relationship not found' });
    }
  } catch (error) {
    console.error('Error deleting relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = controllers;
