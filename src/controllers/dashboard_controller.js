const db = require('../models'); // importa todos os modelos
const sequelize = require('../DB/db'); // importa a instância Sequelize

// ✅ Estatísticas gerais de propostas
exports.getPropostasStats = async (req, res) => {
  try {
    const total = await db.proposta.count();
    const ativas = await db.proposta.count({ where: { is_hidden: false } });
    const ocultas = await db.proposta.count({ where: { is_hidden: true } });

    res.json({ total, ativas, ocultas });
  } catch (err) {
    console.error("Erro ao buscar estatísticas:", err);
    res.status(500).json({ error: "Erro ao buscar estatísticas de propostas" });
  }
};

exports.getPropostasPorEmpresa = async (req, res) => {
  try {
    const propostas = await db.proposta.findAll({
      attributes: [
        'id_empresa',
        [sequelize.fn('COUNT', sequelize.col('id_proposta')), 'total']
      ],
      group: ['id_empresa'],
      raw: true
    });

    res.json(propostas);
  } catch (err) {
    console.error("Erro ao buscar propostas por empresa:", err);
    res.status(500).json({ error: "Erro ao buscar propostas por empresa" });
  }
};

exports.getStudentsCount = async (req, res) => {
  try {
    const total = await db.USER.count({ where: { roleid: 2 } }); // ✅ Modelo USER + filtro correto
    res.json({ total });
  } catch (err) {
    console.error("❌ Erro ao buscar número de estudantes:", err);
    res.status(500).json({ error: "Erro ao buscar número de estudantes" });
  }
};


