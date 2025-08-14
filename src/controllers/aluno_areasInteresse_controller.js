const { aluno_areasinteresse, areas_interesse } = require('../models');
const { Op } = require('sequelize');

const controllers = {};

// GET all
controllers.getAllAlunoInteresse = async (req, res) => {
  try {
    const relationships = await aluno_areasinteresse.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// GET by ID and type (user | interesse)
controllers.getCurso_AlunoInteresse = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;

  let where = {};
  if (type === 'user') {
    where = { user_id: id };
  } else if (type === 'interesse') {
    where = { id_areainteresse: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user" or "interesse".' });
  }

  try {
    const relationships = await aluno_areasinteresse.findAll({ where });
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching by type:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// CREATE
controllers.createAlunoInteresse = async (req, res) => {
  const { user_id, id_areainteresse } = req.body;

  if (!user_id || !id_areainteresse) {
    return res.status(400).json({ message: 'user_id and id_areainteresse are required.' });
  }

  try {
    const newRelationship = await aluno_areasinteresse.create({ user_id, id_areainteresse });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// UPDATE
controllers.updateAlunoInteresse = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  const { user_id, id_areainteresse } = req.body;

  let where = {};
  if (type === 'user') {
    where = { user_id: id };
  } else if (type === 'interesse') {
    where = { id_areainteresse: id };
  } else {
    return res.status(400).json({ message: 'Invalid type parameter. Use "user" or "interesse".' });
  }

  try {
    const [updatedCount] = await aluno_areasinteresse.update(
      { user_id, id_areainteresse },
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

// DELETE (por qualquer campo)
controllers.deleteAlunoInteresse = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedCount = await aluno_areasinteresse.destroy({
      where: {
        [Op.or]: [
          { user_id: id },
          { id_areainteresse: id }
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

// GET pretty -> [{ id, nome }]
controllers.getByUserPretty = async (req, res) => {
  try {
    const { userId } = req.params;

    const rows = await aluno_areasinteresse.findAll({
      where: { user_id: userId },
      attributes: ['user_id', 'id_areainteresse'],
      include: [{
        model: areas_interesse,
        as: 'area', // ver associação abaixo
        attributes: ['id_areainteresse', 'nome_areainteresse']
      }]
    });

    const result = rows.map(r => ({
      id: r.area?.id_areainteresse,
      nome: r.area?.nome_areainteresse
    })).filter(x => x.id);

    res.json(result);
  } catch (e) {
    console.error('Erro ao buscar áreas (pretty):', e);
    res.status(500).json({ message: 'Erro interno' });
  }
};

module.exports = controllers;
