const { competencias_soft_skills: COMPETENCIAS_SOFT_SKILLS } = require('../models'); // Destructure correctly — Sequelize model name is lowercase
const controllers = {};

controllers.getAllCss = async (req, res) => {
    try {
        const competenciasSoftSkills = await COMPETENCIAS_SOFT_SKILLS.findAll();
        res.json(competenciasSoftSkills);
    } catch (error) {
        console.error('Error fetching competencias soft skills:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

controllers.getCss = async (req, res) => {
    const { id_competencia_skill } = req.params;
    try {
        const competenciasSoftSkills = await COMPETENCIAS_SOFT_SKILLS.findByPk(id_competencia_skill);
        if (!competenciasSoftSkills) {
            return res.status(404).json({ error: 'Competencias soft skills not found' });
        }
        res.json(competenciasSoftSkills);
    } catch (error) {
        console.error('Error fetching competencias soft skills:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

controllers.createCss = async (req, res) => {
    const { COMPETENCIA_SKILL, NOME_COMPETENCIA_SKILL, DESC_COMPETENCIA_SKILL } = req.body;
    try {
        const newCompetenciaSoftSkill = await COMPETENCIAS_SOFT_SKILLS.create({
            COMPETENCIA_SKILL,
            NOME_COMPETENCIA_SKILL,
            DESC_COMPETENCIA_SKILL
        });
        res.status(201).json(newCompetenciaSoftSkill);
    } catch (error) {
        console.error('Error creating competencias soft skills:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

controllers.updateCss = async (req, res) => {
    const { id_competencia_skill } = req.params;
    const { COMPETENCIA_SKILL, NOME_COMPETENCIA_SKILL, DESC_COMPETENCIA_SKILL } = req.body;
    try {
        const competenciasSoftSkills = await COMPETENCIAS_SOFT_SKILLS.findByPk(id_competencia_skill);
        if (!competenciasSoftSkills) {
            return res.status(404).json({ error: 'Competencias soft skills not found' });
        }
        competenciasSoftSkills.COMPETENCIA_SKILL = COMPETENCIA_SKILL;
        competenciasSoftSkills.NOME_COMPETENCIA_SKILL = NOME_COMPETENCIA_SKILL;
        competenciasSoftSkills.DESC_COMPETENCIA_SKILL = DESC_COMPETENCIA_SKILL;
        await competenciasSoftSkills.save();
        res.json(competenciasSoftSkills);
    } catch (error) {
        console.error('Error updating competencias soft skills:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}

controllers.deleteCss = async (req, res) => {
    const { id_competencia_skill } = req.params;
    try {
        const competenciasSoftSkills = await COMPETENCIAS_SOFT_SKILLS.findByPk(id_competencia_skill);
        if (!competenciasSoftSkills) {
            return res.status(404).json({ error: 'Competencias soft skills not found' });
        }
        await competenciasSoftSkills.destroy();
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting competencias soft skills:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}
module.exports = controllers;