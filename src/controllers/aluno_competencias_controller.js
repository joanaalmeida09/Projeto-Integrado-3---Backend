const { aluno_competencias, competencias_soft_skills } = require('../models');
const { Op } = require('sequelize');

// GET all relationships
async function getAllAlunoCompetencia(req, res) {
  try {
    const relationships = await aluno_competencias.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// GET by ID and type (user | competencia)
async function getCurso_AlunoCompetencia(req, res) {
  const id = req.params.id;
  const type = req.params.type;

  let where = {};
  if (type === 'user') {
    where = { user_id: id };
  } else if (type === 'competencia') {
    where = { id_competencia_skill: id };
  } else {
    return res.status(400).json({ message: 'Invalid type. Use "user" or "competencia".' });
  }

  try {
    const relationships = await aluno_competencias.findAll({ where });
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching by type:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// POST create relationship
async function createAlunoCompetencia(req, res) {
  const { user_id, id_competencia_skill } = req.body;
  if (!user_id || !id_competencia_skill) {
    return res.status(400).json({ message: 'user_id and id_competencia_skill are required.' });
  }

  try {
    const newRelationship = await aluno_competencias.create({ user_id, id_competencia_skill });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

// PUT update relationship
async function updateAlunoCompetencia(req, res) {
  const id = req.params.id;
  const type = req.params.type;
  const { user_id, id_competencia_skill } = req.body;

  let where = {};
  if (type === 'user') {
    where = { user_id: id };
  } else if (type === 'competencia') {
    where = { id_competencia_skill: id };
  } else {
    return res.status(400).json({ message: 'Invalid type. Use "user" or "competencia".' });
  }

  try {
    const [updatedCount] = await aluno_competencias.update(
      { user_id, id_competencia_skill },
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
}

// DELETE by any one of the keys
async function deleteAlunoCompetencia(req, res) {
  const id = req.params.id;
  try {
    const deletedCount = await aluno_competencias.destroy({
      where: {
        [Op.or]: [
          { user_id: id },
          { id_competencia_skill: id },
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
}

// GET pretty list by userId -> [{ id, nome }]
async function getByUserPretty(req, res) {
  try {
    const { userId } = req.params;

    const rows = await aluno_competencias.findAll({
      where: { user_id: userId },
      attributes: ['user_id', 'id_competencia_skill'],
      include: [{
        model: competencias_soft_skills,
        as: 'skill', // ver associação abaixo
        attributes: ['id_competencia_skill', 'nome_competencia_skill']
      }]
    });

    const pretty = rows.map(r => ({
      id: r.skill?.id_competencia_skill,
      nome: r.skill?.nome_competencia_skill
    })).filter(x => x.id); // remove nulls se houver

    res.status(200).json(pretty);
  } catch (error) {
    console.error('Error fetching pretty list:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
}

module.exports = {
  getAllAlunoCompetencia,
  getCurso_AlunoCompetencia,
  createAlunoCompetencia,
  updateAlunoCompetencia,
  deleteAlunoCompetencia,
  getByUserPretty,
};
