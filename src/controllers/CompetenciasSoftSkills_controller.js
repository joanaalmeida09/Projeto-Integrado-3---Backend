const { competencias_soft_skills } = require('../models');

const controller = {};

controller.getAllCss = async (req, res) => {
  try {
    const lista = await competencias_soft_skills.findAll();
    res.status(200).json(lista);
  } catch (error) {
    console.error("Erro ao buscar competências:", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

controller.getCss = async (req, res) => {
  const { id } = req.params;
  try {
    const css = await competencias_soft_skills.findByPk(id);
    if (css) {
      res.status(200).json(css);
    } else {
      res.status(404).json({ message: "Competência não encontrada" });
    }
  } catch (error) {
    console.error("Erro ao buscar competência:", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

controller.createCss = async (req, res) => {
  try {
    const nova = await competencias_soft_skills.create(req.body);
    res.status(201).json(nova);
  } catch (error) {
    console.error("Erro ao criar competência:", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

controller.updateCss = async (req, res) => {
  const { id } = req.params;
  try {
    const css = await competencias_soft_skills.findByPk(id);
    if (css) {
      await css.update(req.body);
      res.status(200).json(css);
    } else {
      res.status(404).json({ message: "Competência não encontrada" });
    }
  } catch (error) {
    console.error("Erro ao atualizar competência:", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

controller.deleteCss = async (req, res) => {
  const { id } = req.params;
  try {
    const css = await competencias_soft_skills.findByPk(id);
    if (css) {
      await css.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: "Competência não encontrada" });
    }
  } catch (error) {
    console.error("Erro ao apagar competência:", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

module.exports = controller;
