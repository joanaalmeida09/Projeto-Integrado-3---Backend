const { proposta_competencias } = require('../models');
const { Op } = require('sequelize');

const controllers = {};

// GET all relationships
controllers.getAllCompetencia_Proposta = async (req, res) => {
  try {
    const relationships = await proposta_competencias.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET by ID and type (competencia or proposta)
controllers.getCompetencia_PropostaByIdAndType = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;

  let where = {};

  if (type === 'competencia') {
    where = { ID_COMPETENCIA_SKILL: id };
  } else if (type === 'proposta') {
    where = { ID_PROPOSTA: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "competencia" or "proposta".' });
  }

  try {
    const relationships = await proposta_competencias.findAll({ where });
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching by type:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// POST create relationship
controllers.createCompetencia_Proposta = async (req, res) => {
  const { ID_COMPETENCIA_SKILL, ID_PROPOSTA } = req.body;

  try {
    const newRelationship = await proposta_competencias.create({ ID_COMPETENCIA_SKILL, ID_PROPOSTA });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// PUT update by one of the fields (not ideal for composite keys, but following your pattern)
controllers.updateCompetencia_Proposta = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  const { ID_COMPETENCIA_SKILL, ID_PROPOSTA } = req.body;

  let where = {};

  if (type === 'competencia') {
    where = { ID_COMPETENCIA_SKILL: id };
  } else if (type === 'proposta') {
    where = { ID_PROPOSTA: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "competencia" or "proposta".' });
  }

  try {
    const [updatedCount] = await proposta_competencias.update(
      { ID_COMPETENCIA_SKILL, ID_PROPOSTA },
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

// DELETE by either ID
controllers.deleteCompetencia_Proposta = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedCount = await proposta_competencias.destroy({
      where: {
        // [Op.or]: [
          // { ID_COMPETENCIA_SKILL: id },
          id_proposta: id
        // ]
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
