const { departamentos } = require('../models');

const departamentoController = {};

// Buscar todos os departamentos
departamentoController.getAllDepartamentos = async (req, res) => {
  try {
    const lista = await departamentos.findAll();
    res.status(200).json(lista);
  } catch (error) {
    console.error('Erro ao buscar departamentos:', error);
    res.status(500).json({ message: 'Erro interno ao buscar departamentos' });
  }
};

module.exports = departamentoController;
