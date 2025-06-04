const { relationship_2: RELATIONSHIP_2 } = require('../models'); // Sequelize returns lowercase keys unless customized

const controllers = {};

// Get all relationships
controllers.getAllCurso_Ano = async (req, res) => {
  try {
    const relationships = await RELATIONSHIP_2.findAll();
    res.status(200).json(relationships);
  } catch (error) {
    console.error('Error fetching relationships:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Get by ID and type (either curso or ano)
controllers.getCurso_AnoByIdAndType = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;

  if (type === 'curso') {
    try {
      const relationships = await RELATIONSHIP_2.findAll({ where: { ID_CURSO: id } });
      res.status(200).json(relationships);
    } catch (error) {
      console.error('Error fetching by curso ID:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else if (type === 'ano') {
    try {
      const relationships = await RELATIONSHIP_2.findAll({ where: { ID_ANOS: id } });
      res.status(200).json(relationships);
    } catch (error) {
      console.error('Error fetching by ano ID:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  } else {
    res.status(400).json({ message: 'Invalid type parameter. Use "curso" or "ano".' });
  }
};

// Create a new relationship
controllers.createCurso_Ano = async (req, res) => {
  const { ID_CURSO, ID_ANOS } = req.body;

  try {
    const newRelationship = await RELATIONSHIP_2.create({ ID_CURSO, ID_ANOS });
    res.status(201).json(newRelationship);
  } catch (error) {
    console.error('Error creating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Update a relationship based on ID and type
controllers.updateCurso_Ano = async (req, res) => {
  const id = req.params.id;
  const type = req.params.type;
  const { ID_CURSO, ID_ANOS } = req.body;

  if (type !== 'curso' && type !== 'ano') {
    return res.status(400).json({ message: 'Invalid type parameter. Use "curso" or "ano".' });
  }

  try {
    let condition = {};
    let updateFields = {};

    if (type === 'curso') {
      condition = { ID_CURSO: id };
      updateFields = { ID_ANOS };
    } else {
      condition = { ID_ANOS: id };
      updateFields = { ID_CURSO };
    }

    const [updatedCount] = await RELATIONSHIP_2.update(updateFields, { where: condition });

    if (updatedCount > 0) {
      res.status(200).json({ message: 'Relationship updated successfully' });
    } else {
      res.status(404).json({ message: 'Relationship not found' });
    }
  } catch (error) {
    console.error('Error updating relationship:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Delete a relationship by ID (either by curso or ano)
controllers.deleteCurso_Ano = async (req, res) => {
  const id = req.params.id;

  try {
    const deletedCount = await RELATIONSHIP_2.destroy({
      where: {
        [RELATIONSHIP_2.sequelize.Op.or]: [
          { ID_CURSO: id },
          { ID_ANOS: id }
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
