const { tipoproposta: TIPOPROPOSTA } = require('../models');

const controllers = {};

// GET: Fetch all TIPOPROPOSTA records
controllers.getAllTiposProposta = async (req, res) => {
  try {
    const tipos = await TIPOPROPOSTA.findAll();
    res.status(200).json(tipos);
  } catch (error) {
    console.error('Error fetching TIPOPROPOSTA:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET: Fetch a TIPOPROPOSTA by ID
controllers.getTipoPropostaById = async (req, res) => {
  const id = req.params.id;
  try {
    const tipo = await TIPOPROPOSTA.findByPk(id);
    if (tipo) {
      res.status(200).json(tipo);
    } else {
      res.status(404).json({ message: 'Tipo de proposta não encontrado' });
    }
  } catch (error) {
    console.error('Error fetching TIPOPROPOSTA by ID:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// POST: Create a new TIPOPROPOSTA
controllers.createTipoProposta = async (req, res) => {
  const { NOMETIPOPROPOSTA } = req.body;
  try {
    const newTipo = await TIPOPROPOSTA.create({ NOMETIPOPROPOSTA });
    res.status(201).json(newTipo);
  } catch (error) {
    console.error('Error creating TIPOPROPOSTA:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// PUT: Update an existing TIPOPROPOSTA
controllers.updateTipoProposta = async (req, res) => {
  const id = req.params.id;
  const { NOMETIPOPROPOSTA } = req.body;
  try {
    const tipo = await TIPOPROPOSTA.findByPk(id);
    if (tipo) {
      tipo.NOMETIPOPROPOSTA = NOMETIPOPROPOSTA;
      await tipo.save();
      res.status(200).json(tipo);
    } else {
      res.status(404).json({ message: 'Tipo de proposta não encontrado' });
    }
  } catch (error) {
    console.error('Error updating TIPOPROPOSTA:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// DELETE: Delete a TIPOPROPOSTA
controllers.deleteTipoProposta = async (req, res) => {
  const id = req.params.id;
  try {
    const tipo = await TIPOPROPOSTA.findByPk(id);
    if (tipo) {
      await tipo.destroy();
      res.status(200).json({ message: 'Tipo de proposta removido com sucesso' });
    } else {
      res.status(404).json({ message: 'Tipo de proposta não encontrado' });
    }
  } catch (error) {
    console.error('Error deleting TIPOPROPOSTA:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = controllers;