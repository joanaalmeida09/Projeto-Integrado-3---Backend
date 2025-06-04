const { relationship_1: RELATIONSHIP_1 } = require('../models'); // Destructure correctly — Sequelize model name is lowercase

const controllers = {};

controllers.getAllCurso_Aluno = async (req, res) => {
    try {
        const relationships = await RELATIONSHIP_1.findAll();
        res.status(200).json(relationships);
    } catch (error) {
        console.error('Error fetching relationships:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.getCurso_AlunoByIdAndType = async (req, res) => {
    const id_relationship = req.params.id;
    const type = req.params.type;
    if (type == "aluno") {
        try {
            const relationships = await RELATIONSHIP_1.findAll({ where: { ID_ALUNO: id_relationship } });
            res.status(200).json(relationships);
        } catch (error) {
            console.error('Error fetching relationships by aluno ID:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
    else if (type == "curso") {
        try {
            const relationships = await RELATIONSHIP_1.findAll({ where: { ID_CURSO: id_relationship } });
            res.status(200).json(relationships);
        } catch (error) {
            console.error('Error fetching relationships by curso ID:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }else {
        res.status(400).json({ message: 'Invalid type parameter. Use "aluno" or "curso".' });
    }
}
    


controllers.createCurso_Aluno = async (req, res) => {
    const { ID_CURSO, ID_ALUNO } = req.body;
    try {
        const newRelationship = await RELATIONSHIP_1.create({ ID_CURSO, USER_ID, ID_ALUNO });
        res.status(201).json(newRelationship);
    } catch (error) {
        console.error('Error creating relationship:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

controllers.updateCurso_Aluno = async (req, res) => {
    const id_relationship = req.params.id;
    const type = req.params.type;
    if (type !== "aluno" && type !== "curso") {
        return res.status(400).json({ message: 'Invalid type parameter. Use "aluno" or "curso".' });
    }
    const { ID_CURSO, USER_ID, ID_ALUNO } = req.body;
    if (type == "aluno") {
        try {
            const relationship = await RELATIONSHIP_1.findAll({ where: { ID_ALUNO: id_relationship } });
            if (relationship.length > 0) {
                await RELATIONSHIP_1.update({ ID_CURSO }, { where: { ID_ALUNO: id_relationship } });
                res.status(200).json({ message: 'Relationship updated successfully' });
            } else {
                res.status(404).json({ message: 'Relationship not found for the given aluno ID' });
            }
            
    } catch (error) {
            console.error('Error updating relationship:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }

} else if (type == "curso") {
        try {
            const relationship = await RELATIONSHIP_1.findAll({ where: { ID_CURSO: id_relationship } });
            if (relationship.length > 0) {
                await RELATIONSHIP_1.update({ USER_ID, ID_ALUNO }, { where: { ID_CURSO: id_relationship } });
                res.status(200).json({ message: 'Relationship updated successfully' });
            } else {
                res.status(404).json({ message: 'Relationship not found for the given curso ID' });
            }
        } catch (error) {
            console.error('Error updating relationship:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    }
}

controllers.deleteCurso_Aluno = async (req, res) => {
    const id_relationship = req.params.id;
    try {
        const relationship = await RELATIONSHIP_1.findAll({ where: { ID_ALUNO: id_relationship } });
        if (relationship) {
            await relationship.destroy();
            res.status(200).json({ message: 'Relationship deleted successfully' });
        } else {
            res.status(404).json({ message: 'Relationship not found' });
        }
    } catch (error) {
        console.error('Error deleting relationship:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

module.exports = controllers;

