// controllers/propostas_controller.js
const models = require('../models');
const Proposta = models.proposta;
const Notificacoes = models.notificacoes;
const competencias_soft_skills = models.competencias_soft_skills;
const departamentos = models.departamentos;
const tipocontrato = models.tipocontrato;
const USER = models.USER;

// Dependências que podem referenciar proposta (se existirem)
const Favoritos = models.propostas_favoritas || null;
const Candidaturas = models.candidaturas || models.candidatura || null;
const PropostaSoftskill = models.proposta_softskill || null;

const { Op } = require('sequelize');
const sequelize = models.sequelize;

const controllers = {};

// ========= Helpers =========
async function sendNotif({ user_id, titulo, descricao, alvo_notificacao }) {
  try {
    if (!user_id || !titulo || !descricao || !alvo_notificacao) return;
    await Notificacoes.create({
      user_id,
      titulonotificacao: titulo,
      descricao,
      alvo_notificacao,
      status: 'UNREAD',
    });
  } catch (e) {
    console.error('Falha ao criar notificação:', e);
  }
}

async function logGestor(user_id, descricao) {
  try {
    if (!user_id || !descricao) return;
    await Notificacoes.create({
      user_id,
      titulonotificacao: 'Atividade do Gestor',
      descricao,
      alvo_notificacao: 'GESTOR_LOG',
      status: 'UNREAD',
    });
  } catch (e) {
    console.error('Falha ao registar log do gestor:', e);
  }
}

async function getAdmins() {
  try {
    return await USER.findAll({ where: { roleid: 4 }, attributes: ['user_id'] });
  } catch (e) {
    console.error('Falha a ler admins:', e);
    return [];
  }
}

async function getAlunosIds() {
  try {
    const alunos = await USER.findAll({ where: { roleid: 2 }, attributes: ['user_id'] });
    return alunos.map(a => a.user_id);
  } catch (e) {
    console.error('Falha a ler alunos:', e);
    return [];
  }
}

// ========================= GET /propostas (públicas) =========================
controllers.getAllPropostas = async (_req, res) => {
  try {
    const propostasList = await Proposta.findAll({
      where: { is_hidden: false },
      attributes: [
        'id_proposta','titulo','descricao','id_tipocontrato','localtrabalho',
        'prazo_candidatura','validada','competencias_tecnicas','contactoentrevista',
        'email','photo_path','id_departamento','id_empresa','user_id'
      ],
      include: [{
        model: competencias_soft_skills,
        as: 'competencias',
        through: { attributes: [] }
      }]
    });

    const resultado = propostasList.map(p => ({
      id_proposta: p.id_proposta,
      titulo: p.titulo,
      descricao: p.descricao,
      id_tipocontrato: p.id_tipocontrato,
      localtrabalho: p.localtrabalho,
      prazo_candidatura: p.prazo_candidatura,
      validada: p.validada,
      competencias_tecnicas: p.competencias_tecnicas,
      contactoentrevista: p.contactoentrevista,
      email: p.email,
      photo_path: p.photo_path,
      id_departamento: p.id_departamento,
      id_softskill: (Array.isArray(p.competencias) && p.competencias[0])
        ? p.competencias[0].id_competencia_skill
        : null,
      id_empresa: p.id_empresa,
      user_id: p.user_id,
    }));

    res.status(200).json(resultado);
  } catch (error) {
    console.error('Error fetching propostas:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// ========================= GET /propostas/:id =========================
controllers.getPropostaById = async (req, res) => {
  try {
    const id = req.params.id;
    const p = await Proposta.findByPk(id, {
      include: [
        { model: competencias_soft_skills, as: 'competencias' },
        { model: departamentos, as: 'departamento' },
        { model: tipocontrato, as: 'tipocontrato' }
      ]
    });
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    res.json({
      id_proposta: p.id_proposta,
      titulo: p.titulo,
      descricao: p.descricao,
      id_tipocontrato: p.id_tipocontrato,
      perfil_candidato: p.departamento?.nome_departamento || null,
      tipo_contrato: p.tipocontrato?.tipocontrato || null,
      localtrabalho: p.localtrabalho,
      prazo_candidatura: p.prazo_candidatura,
      competencias_tecnicas: p.competencias_tecnicas,
      contactoentrevista: p.contactoentrevista,
      email: p.email,
      photo_path: p.photo_path,
      id_departamento: p.id_departamento,
      nome_departamento: p.departamento?.nome_departamento || null,
      id_softskill: (Array.isArray(p.competencias) && p.competencias[0]) ? p.competencias[0].id_competencia_skill : null,
      nome_softskill: (Array.isArray(p.competencias) && p.competencias[0]) ? p.competencias[0].nome_competencia_skill : null
    });
  } catch (error) {
    console.error('Erro ao buscar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao buscar proposta' });
  }
};

// ========================= GET /propostas/filtros =========================
controllers.getPropostasFiltradas = async (req, res) => {
  try {
    const { departamentos: depsQuery, contratos: contratosQuery, local } = req.query;
    const where = { is_hidden: false };

    if (depsQuery) {
      const ids = depsQuery.split(',').map(n => parseInt(n, 10)).filter(n => !Number.isNaN(n));
      if (ids.length) where.id_departamento = { [Op.in]: ids };
    }
    if (contratosQuery) {
      const ids = contratosQuery.split(',').map(n => parseInt(n, 10)).filter(n => !Number.isNaN(n));
      if (ids.length) where.id_tipocontrato = { [Op.in]: ids };
    }
    if (local && local.trim()) {
      where.localtrabalho = { [Op.iLike]: `%${local.trim()}%` };
    }

    const resultados = await Proposta.findAll({
      where,
      include: [
        { model: competencias_soft_skills, as: 'competencias' },
        { model: departamentos, as: 'departamento' },
        { model: tipocontrato, as: 'tipocontrato' },
      ],
      order: [['id_proposta', 'DESC']],
    });

    return res.status(200).json(resultados);
  } catch (err) {
    console.error('Erro ao filtrar propostas:', err);
    return res.status(500).json({ message: 'Erro interno ao filtrar propostas' });
  }
};

// ========================= POST /propostas =========================
controllers.createProposta = async (req, res) => {
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas,
    id_softskill, id_empresa, submetido_por
  } = req.body;

  try {
    const novaProposta = await Proposta.create({
      user_id, use_user_id, id_tipoproposta, id_tipocontrato,
      titulo, localtrabalho, descricao, contactoentrevista,
      validada, photo_path, prazo_candidatura,
      id_departamento, email, competencias_tecnicas,
      id_empresa, submetido_por
    });

    if (id_softskill) await novaProposta.setCompetencias([id_softskill]);

    // Notificar admins da submissão
    try {
      const admins = await getAdmins();
      const nomeProposta = novaProposta.titulo || '';
      for (const adm of admins) {
        await sendNotif({
          user_id: adm.user_id,
          titulo: 'Nova proposta para validação',
          descricao: `Foi submetida a proposta "${nomeProposta}" e aguarda aprovação.`,
          alvo_notificacao: 'ADMIN',
        });
      }
    } catch (e) {
      console.error('Erro ao notificar admins na submissão:', e);
    }

    // Se já está validada ou criada por admin, notificar alunos
    try {
      let isCriadorAdmin = false;
      if (use_user_id) {
        const criador = await USER.findByPk(use_user_id, { attributes: ['roleid'] });
        isCriadorAdmin = !!criador && Number(criador.roleid) === 4;
      }
      if (isCriadorAdmin || !!validada) {
        const alunosIds = await getAlunosIds();
        if (alunosIds.length) {
          const tituloNotif = 'Nova proposta publicada';
          const descNotif = `Foi publicada a proposta "${novaProposta.titulo || ''}". Consulta as novas oportunidades.`;
          await Notificacoes.bulkCreate(
            alunosIds.map(id => ({
              user_id: id,
              titulonotificacao: tituloNotif,
              descricao: descNotif,
              alvo_notificacao: 'ALUNO',
              status: 'UNREAD',
            }))
          );
        }
      }
    } catch (e) {
      console.error('Falha ao notificar alunos na criação:', e);
    }

    res.status(201).json(novaProposta);
  } catch (error) {
    console.error('Erro ao criar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao criar proposta' });
  }
};

// ========================= PUT /propostas/:id =========================
controllers.updateProposta = async (req, res) => {
  const id_proposta = req.params.id;
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas,
    id_softskill, id_empresa, submetido_por
  } = req.body;

  try {
    const p = await Proposta.findByPk(id_proposta);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({
      user_id, use_user_id, id_tipoproposta, id_tipocontrato,
      titulo, localtrabalho, descricao, contactoentrevista,
      validada, photo_path, prazo_candidatura,
      id_departamento, email, competencias_tecnicas,
      id_empresa, submetido_por
    });

    if (id_softskill) await p.setCompetencias([id_softskill]);

    // Log do gestor e notificação admin
    const actorId = Number(use_user_id || user_id || 0);
    if (actorId) await logGestor(actorId, `Editou a proposta "${p.titulo}".`);

    const admins = await getAdmins();
    for (const a of admins) {
      await sendNotif({
        user_id: a.user_id,
        titulo: 'Proposta atualizada',
        descricao: `A proposta "${p.titulo}" foi editada por um gestor.`,
        alvo_notificacao: 'ADMIN',
      });
    }

    res.status(200).json(p);
  } catch (error) {
    console.error('Erro ao atualizar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao atualizar proposta' });
  }
};

// ========================= DELETE /propostas/:id =========================
controllers.deleteProposta = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: 'ID inválido' });

  const t = await sequelize.transaction();
  try {
    const p = await Proposta.findByPk(id, { transaction: t });
    if (!p) {
      await t.rollback();
      return res.status(404).json({ message: 'Proposta não encontrada' });
    }

    // Limpeza manual de dependências
    if (Favoritos)         await Favoritos.destroy({ where: { id_proposta: id }, transaction: t });
    if (Candidaturas)      await Candidaturas.destroy({ where: { id_proposta: id }, transaction: t });
    if (PropostaSoftskill) await PropostaSoftskill.destroy({ where: { id_proposta: id }, transaction: t });

    await p.destroy({ transaction: t });
    await t.commit();
    return res.sendStatus(204);
  } catch (error) {
    await t.rollback();
    console.error('Erro ao eliminar proposta:',
      error?.name,
      error?.original?.detail || error?.parent?.detail || error?.message
    );
    return res.status(500).json({ message: 'Erro interno ao eliminar proposta' });
  }
};

// ========================= PUT /propostas/:id/aprovar =========================
controllers.aprovarProposta = async (req, res) => {
  try {
    const p = await Proposta.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({ validada: true });

    await sendNotif({
      user_id: Number(p.user_id) || null,
      titulo: 'Proposta aprovada',
      descricao: `A sua proposta "${p.titulo || ''}" foi aprovada pelo administrador.`,
      alvo_notificacao: 'EMPRESA',
    });

    try {
      const alunosIds = await getAlunosIds();
      if (alunosIds.length) {
        const titulo = 'Nova proposta aprovada';
        const descricao = `Foi aprovada a proposta "${p.titulo || ''}". Consulta as novas oportunidades.`;
        await Notificacoes.bulkCreate(
          alunosIds.map(id => ({
            user_id: id,
            titulonotificacao: titulo,
            descricao,
            alvo_notificacao: 'ALUNO',
            status: 'UNREAD',
          }))
        );
      }
    } catch (e) {
      console.error('Falha ao notificar alunos:', e);
    }

    res.status(200).json({ message: 'Proposta aprovada e notificações enviadas' });
  } catch (error) {
    console.error('Erro em aprovarProposta:', error);
    res.status(500).json({ message: 'Erro ao aprovar proposta' });
  }
};

// ========================= Ocultar / Reativar =========================
controllers.ocultarProposta = async (req, res) => {
  try {
    const p = await Proposta.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({ is_hidden: true });

    // Log + Admins
    const actorId = Number(req.body?.use_user_id || req.body?.user_id || 0);
    if (actorId) await logGestor(actorId, `Ocultou a proposta "${p.titulo}".`);

    const admins = await getAdmins();
    for (const a of admins) {
      await sendNotif({
        user_id: a.user_id,
        titulo: 'Proposta ocultada',
        descricao: `A proposta "${p.titulo}" foi ocultada por um gestor.`,
        alvo_notificacao: 'ADMIN',
      });
    }

    res.status(200).json({ message: 'Proposta ocultada com sucesso' });
  } catch (err) {
    console.error('Erro ao ocultar proposta:', err);
    res.status(500).json({ message: 'Erro interno ao ocultar proposta' });
  }
};

controllers.reativarProposta = async (req, res) => {
  try {
    const p = await Proposta.findByPk(req.params.id);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({ is_hidden: false });

    // Log + Admins
    const actorId = Number(req.body?.use_user_id || req.body?.user_id || 0);
    if (actorId) await logGestor(actorId, `Reativou a proposta "${p.titulo}".`);

    const admins = await getAdmins();
    for (const a of admins) {
      await sendNotif({
        user_id: a.user_id,
        titulo: 'Proposta reativada',
        descricao: `A proposta "${p.titulo}" foi reativada por um gestor.`,
        alvo_notificacao: 'ADMIN',
      });
    }

    res.status(200).json({ message: 'Proposta reativada com sucesso' });
  } catch (err) {
    console.error('Erro ao reativar proposta:', err);
    res.status(500).json({ message: 'Erro interno ao reativar proposta' });
  }
};

// ========================= Admin: todas =========================
controllers.getAllPropostasAdmin = async (_req, res) => {
  try {
    const propostasList = await Proposta.findAll();
    res.status(200).json(propostasList);
  } catch (error) {
    console.error('Erro ao buscar todas as propostas:', error);
    res.status(500).json({ message: 'Erro interno ao buscar propostas' });
  }
};

module.exports = controllers;
