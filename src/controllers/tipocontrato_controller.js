const { tipocontrato: TIPOCONTRATO } = require('../models');

const controllers = {};

// GET: Get all contract types
controllers.getAllTiposContrato = async (req, res) => {
  try {
    const tipos = await TIPOCONTRATO.findAll();
    res.status(200).json(tipos);
  } catch (error) {
    console.error('Error fetching TIPOCONTRATO records:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET: Get contract type by ID
controllers.getTipoContratoById = async (req, res) => {
  const id = req.params.id;
  try {
    const tipo = await TIPOCONTRATO.findByPk(id);
    if (tipo) {
      res.status(200).json(tipo);
    } else {
      res.status(404).json({ message: 'Tipo de contrato não encontrado' });
    }
  } catch (error) {
    console.error('Error fetching TIPOCONTRATO by ID:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// POST: Create a new contract type
controllers.createTipoContrato = async (req, res) => {
  const { TIPOCONTRATO: tipoContrato } = req.body;
  try {
    const newTipo = await TIPOCONTRATO.create({ TIPOCONTRATO: tipoContrato });
    res.status(201).json(newTipo);
  } catch (error) {
    console.error('Error creating TIPOCONTRATO:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// PUT: Update contract type by ID
controllers.updateTipoContrato = async (req, res) => {
  const id = req.params.id;
  const { TIPOCONTRATO: tipoContrato } = req.body;
  try {
    const tipo = await TIPOCONTRATO.findByPk(id);
    if (tipo) {
      tipo.TIPOCONTRATO = tipoContrato;
      await tipo.save();
      res.status(200).json(tipo);
    } else {
      res.status(404).json({ message: 'Tipo de contrato não encontrado' });
    }
  } catch (error) {
    console.error('Error updating TIPOCONTRATO:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// DELETE: Remove contract type by ID
controllers.deleteTipoContrato = async (req, res) => {
  const id = req.params.id;
  try {
    const tipo = await TIPOCONTRATO.findByPk(id);
    if (tipo) {
      await tipo.destroy();
      res.status(200).json({ message: 'Tipo de contrato removido com sucesso' });
    } else {
      res.status(404).json({ message: 'Tipo de contrato não encontrado' });
    }
  } catch (error) {
    console.error('Error deleting TIPOCONTRATO:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = controllers;
