const db = require("../models");
const PropostasOcultas = db.propostas_ocultas;

const propostasOcultasController = {
  listar: async (req, res) => {
    try {
      const propostas = await PropostasOcultas.findAll();
      res.json(propostas);
    } catch (err) {
      console.error("Erro ao listar propostas ocultas:", err);
      res.status(500).json({ erro: "Erro ao buscar propostas ocultas." });
    }
  },

  listarPorAdmin: async (req, res) => {
    const { id } = req.params;

    try {
      const propostas = await PropostasOcultas.findAll({
        where: { id_admin: id }
      });

      res.json(propostas);
    } catch (err) {
      console.error("Erro ao listar propostas por admin:", err);
      res.status(500).json({ erro: "Erro ao buscar propostas ocultas por admin." });
    }
  },

  criar: async (req, res) => {
    const { id_proposta, id_admin } = req.body;

    if (!id_proposta || !id_admin) {
      return res.status(400).json({ erro: "Campos obrigatórios em falta." });
    }

    try {
      const nova = await PropostasOcultas.create({ id_proposta, id_admin });
      res.status(201).json(nova);
    } catch (err) {
      console.error("Erro ao ocultar proposta:", err);
      res.status(500).json({ erro: "Erro ao ocultar proposta." });
    }
  },

  remover: async (req, res) => {
    const { id_proposta } = req.params;

    try {
      const eliminado = await PropostasOcultas.destroy({
        where: { id_proposta },
      });

      if (eliminado === 0) {
        return res.status(404).json({ erro: "Proposta não encontrada." });
      }

      res.status(200).json({ mensagem: "Proposta deixada de estar oculta." });
    } catch (err) {
      console.error("Erro ao remover proposta oculta:", err);
      res.status(500).json({ erro: "Erro ao remover proposta oculta." });
    }
  },
};

module.exports = propostasOcultasController;
