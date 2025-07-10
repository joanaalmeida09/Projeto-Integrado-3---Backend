const db = require("../models");
const PropostaDesativada = db.propostas_desativadas;

// Listar desativadas da empresa
exports.getByEmpresa = async (req, res) => {
  const { id } = req.params;
  try {
    const propostas = await PropostaDesativada.findAll({
      where: { id_empresa: id },
    });
    res.json(propostas);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar propostas desativadas." });
  }
};

// Adicionar proposta desativada
exports.create = async (req, res) => {
  const { id_proposta, id_empresa } = req.body;
  try {
    const nova = await PropostaDesativada.create({ id_proposta, id_empresa });
    res.json(nova);
  } catch (err) {
  console.error("Erro ao desativar proposta:", err); // <-- Adiciona isto
  res.status(500).json({ erro: "Erro ao desativar proposta." });
}
};

// Remover (reativar) proposta
exports.delete = async (req, res) => {
  const { id } = req.params;
  try {
    await PropostaDesativada.destroy({ where: { id_proposta: id } });
    res.json({ msg: "Proposta reativada." });
  } catch (err) {
    res.status(500).json({ erro: "Erro ao reativar proposta." });
  }
};
