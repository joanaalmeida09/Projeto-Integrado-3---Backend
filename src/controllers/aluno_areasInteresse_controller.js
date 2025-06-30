const { aluno_areasinteresse } = require('../models');
const { Op } = require('sequelize');

const controllers = {};

// Get all relationships
controllers.getAllAlunoInteresse = async (req, res) => {
  try {
    const relationships = await aluno_areasinteresse.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Get by ID and type (user, aluno, interesse)
controllers.getCurso_AlunoInteresse = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;

  let where = {};

  if (type === 'user') {
    where = { USER_ID: id };
  } else if (type === 'aluno') {
    where = { ID_ALUNO: id };
  } else if (type === 'interesse') {
    where = { ID_AREAINTERESSE: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user", "aluno", or "interesse".' });
  }

  try {
    const relationships = await aluno_areasinteresse.findAll({ where });
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching by type:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Create a new relationship
controllers.createAlunoInteresse = async (req, res) => {
  const { USER_ID, ID_ALUNO, ID_AREAINTERESSE } = req.body;

  try {
    const newRelationship = await aluno_areasinteresse.create({ USER_ID, ID_ALUNO, ID_AREAINTERESSE });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Update a relationship by matching one field (not ideal with composite PKs)
controllers.updateAlunoInteresse = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  const { USER_ID, ID_ALUNO, ID_AREAINTERESSE } = req.body;

  let where = {};

  if (type === 'user') {
    where = { USER_ID: id };
  } else if (type === 'aluno') {
    where = { ID_ALUNO: id };
  } else if (type === 'interesse') {
    where = { ID_AREAINTERESSE: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user", "aluno", or "interesse".' });
  }

  try {
    const [updatedCount] = await aluno_areasinteresse.update(
      { USER_ID, ID_ALUNO, ID_AREAINTERESSE },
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

// Delete by any one of the PK fields
controllers.deleteAlunoInteresse = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedCount = await aluno_areasinteresse.destroy({
      where: {
        [Op.or]: [
          { USER_ID: id },
          { ID_ALUNO: id },
          { ID_AREAINTERESSE: id }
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
