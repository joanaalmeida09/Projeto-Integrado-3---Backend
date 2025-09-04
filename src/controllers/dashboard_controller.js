const db = require('../models');        // todos os modelos
const sequelize = require('../DB/db');  // instância Sequelize
const { Op } = require('sequelize');    // para filtros (ex.: NOT NULL)

/**
 * ✅ Estatísticas gerais de propostas (aprovadas apenas)
 * - total:   propostas aprovadas (validada = true)
 * - ativas:  aprovadas e visíveis (validada = true AND is_hidden = false)
 * - ocultas: aprovadas mas ocultas (validada = true AND is_hidden = true)
 * - pendentes: ainda por aprovar (validada = false)  ← útil para o admin (opcional no frontend)
 */
exports.getPropostasStats = async (_req, res) => {
  try {
    const [total, ativas, ocultas, pendentes] = await Promise.all([
      db.proposta.count({ where: { validada: true } }),
      db.proposta.count({ where: { validada: true, is_hidden: false } }),
      db.proposta.count({ where: { validada: true, is_hidden: true } }),
      db.proposta.count({ where: { validada: false } }),
    ]);

    res.json({ total, ativas, ocultas, pendentes });
  } catch (err) {
    console.error("Erro ao buscar estatísticas:", err);
    res.status(500).json({ error: "Erro ao buscar estatísticas de propostas" });
  }
};

/**
 * ✅ Propostas por empresa (só aprovadas e com empresa associada)
 * - devolve [{ id_empresa, total }]
 * - ignora propostas sem empresa (id_empresa NULL) e não aprovadas
 */
exports.getPropostasPorEmpresa = async (_req, res) => {
  try {
    const propostas = await db.proposta.findAll({
      attributes: [
        'id_empresa',
        [sequelize.fn('COUNT', sequelize.col('id_proposta')), 'total'],
      ],
      where: {
        validada: true,
        id_empresa: { [Op.ne]: null }, // ignora propostas do admin (sem empresa)
      },
      group: ['id_empresa'],
      raw: true,
    });

    res.json(propostas);
  } catch (err) {
    console.error("Erro ao buscar propostas por empresa:", err);
    res.status(500).json({ error: "Erro ao buscar propostas por empresa" });
  }
};

/**
 * ✅ Total de estudantes (roleid = 2)
 */
exports.getStudentsCount = async (_req, res) => {
  try {
    const total = await db.USER.count({ where: { roleid: 2 } });
    res.json({ total });
  } catch (err) {
    console.error("❌ Erro ao buscar número de estudantes:", err);
    res.status(500).json({ error: "Erro ao buscar número de estudantes" });
  }
};
