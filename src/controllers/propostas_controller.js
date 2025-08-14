const {
  proposta,
  competencias_soft_skills,
  departamentos,
  tipocontrato,
  notificacoes
} = require('../models');
const { Op } = require('sequelize');

const controllers = {};

// ----------------------------------------------------
// GET /propostas/:id
// ----------------------------------------------------
controllers.getPropostaById = async (req, res) => {
  try {
    const id = req.params.id;

    const propostaEncontrada = await proposta.findByPk(id, {
      include: [
        { model: competencias_soft_skills, as: 'competencias' },
        { model: departamentos, as: 'departamento' },
        { model: tipocontrato, as: 'tipocontrato' }
      ]
    });

    if (!propostaEncontrada) {
      return res.status(404).json({ message: 'Proposta não encontrada' });
    }

    res.json({
      id_proposta: propostaEncontrada.id_proposta,
      titulo: propostaEncontrada.titulo,
      descricao: propostaEncontrada.descricao,
      id_tipocontrato: propostaEncontrada.id_tipocontrato,
      perfil_candidato: propostaEncontrada.departamento?.nome_departamento || null,
      tipo_contrato: propostaEncontrada.tipocontrato?.tipocontrato || null,
      localtrabalho: propostaEncontrada.localtrabalho,
      prazo_candidatura: propostaEncontrada.prazo_candidatura,
      competencias_tecnicas: propostaEncontrada.competencias_tecnicas,
      contactoentrevista: propostaEncontrada.contactoentrevista,
      email: propostaEncontrada.email,
      photo_path: propostaEncontrada.photo_path,
      id_departamento: propostaEncontrada.id_departamento,
      nome_departamento: propostaEncontrada.departamento?.nome_departamento || null,
      id_softskill: propostaEncontrada.competencias[0]?.id_competencia_skill || null,
      nome_softskill: propostaEncontrada.competencias[0]?.nome_competencia_skill || null
    });
  } catch (error) {
    console.error("Erro ao buscar proposta:", error);
    res.status(500).json({ message: 'Erro interno ao buscar proposta' });
  }
};

// ----------------------------------------------------
// GET /propostas
// (lista públicas: is_hidden = false)
// ----------------------------------------------------
controllers.getAllPropostas = async (req, res) => {
  try {
    const propostas = await proposta.findAll({
      where: { is_hidden: false },
      include: [{ model: competencias_soft_skills, as: 'competencias' }]
    });

    const resultado = propostas.map(p => ({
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
      id_softskill: p.competencias[0]?.id_competencia_skill || null,
      id_empresa: p.id_empresa,
      user_id: p.user_id,
    }));

    res.status(200).json(resultado);
  } catch (error) {
    console.error('Error fetching propostas:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// ----------------------------------------------------
// NOVO: GET /propostas/filtros
// ?departamentos=1,3&contratos=2,4&local=porto
// (aplica is_hidden=false por padrão)
// ----------------------------------------------------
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

    const resultados = await proposta.findAll({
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

// ----------------------------------------------------
// POST /propostas
// ----------------------------------------------------
controllers.createProposta = async (req, res) => {
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas,
    id_softskill, id_empresa, submetido_por
  } = req.body;

  try {
    const novaProposta = await proposta.create({
      user_id,
      use_user_id,
      id_tipoproposta,
      id_tipocontrato,
      titulo,
      localtrabalho,
      descricao,
      contactoentrevista,
      validada,
      photo_path,
      prazo_candidatura,
      id_departamento,
      email,
      competencias_tecnicas,
      id_empresa,
      submetido_por
    });

    if (id_softskill) {
      await novaProposta.setCompetencias([id_softskill]);
    }

    res.status(201).json(novaProposta);
  } catch (error) {
    console.error('Erro ao criar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao criar proposta' });
  }
};

// ----------------------------------------------------
// PUT /propostas/:id
// ----------------------------------------------------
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
    const propostaExistente = await proposta.findByPk(id_proposta);

    if (!propostaExistente) {
      return res.status(404).json({ message: 'Proposta não encontrada' });
    }

    await propostaExistente.update({
      user_id,
      use_user_id,
      id_tipoproposta,
      id_tipocontrato,
      titulo,
      localtrabalho,
      descricao,
      contactoentrevista,
      validada,
      photo_path,
      prazo_candidatura,
      id_departamento,
      email,
      competencias_tecnicas,
      id_empresa,
      submetido_por
    });

    if (id_softskill) {
      await propostaExistente.setCompetencias([id_softskill]);
    }

    res.status(200).json(propostaExistente);
  } catch (error) {
    console.error('Erro ao atualizar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao atualizar proposta' });
  }
};

// ----------------------------------------------------
// DELETE /propostas/:id
// ----------------------------------------------------
controllers.deleteProposta = async (req, res) => {
  const id_proposta = req.params.id;

  try {
    const propostaExistente = await proposta.findByPk(id_proposta);

    if (!propostaExistente) {
      return res.status(404).json({ message: 'Proposta não encontrada' });
    }

    await propostaExistente.destroy();
    res.status(204).send();
  } catch (error) {
    console.error('Erro ao eliminar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao eliminar proposta' });
  }
};

// ----------------------------------------------------
// PUT /propostas/:id/aprovar  (se precisares)
// ----------------------------------------------------
const aprovarProposta = async (req, res) => {
  try {
    const { id } = req.params;

    const propostaAprovada = await proposta.findByPk(id);
    if (!propostaAprovada) return res.status(404).json({ message: 'Proposta não encontrada' });

    propostaAprovada.validada = true;
    await propostaAprovada.save();

    const userIdEmpresa = propostaAprovada.user_id;

    await notificacoes.create({
      mensagem: 'A sua proposta foi aprovada pelo administrador.',
      user_id: userIdEmpresa,
      lida: false,
      data: new Date()
    });

    return res.status(200).json({ message: 'Proposta aprovada e notificação enviada' });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro ao aprovar proposta', error });
  }
};

// ----------------------------------------------------
// PUT /propostas/:id/ocultar
// ----------------------------------------------------
controllers.ocultarProposta = async (req, res) => {
  const { id } = req.params;
  try {
    const p = await proposta.findByPk(id);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({ is_hidden: true });
    res.status(200).json({ message: 'Proposta ocultada com sucesso' });
  } catch (err) {
    console.error('Erro ao ocultar proposta:', err);
    res.status(500).json({ message: 'Erro interno ao ocultar proposta' });
  }
};

// ----------------------------------------------------
// PUT /propostas/:id/reativar
// ----------------------------------------------------
controllers.reativarProposta = async (req, res) => {
  const { id } = req.params;
  try {
    const p = await proposta.findByPk(id);
    if (!p) return res.status(404).json({ message: 'Proposta não encontrada' });

    await p.update({ is_hidden: false });
    res.status(200).json({ message: 'Proposta reativada com sucesso' });
  } catch (err) {
    console.error('Erro ao reativar proposta:', err);
    res.status(500).json({ message: 'Erro interno ao reativar proposta' });
  }
};

// ----------------------------------------------------
// GET /propostas/propostas-todas  (admin)
// ----------------------------------------------------
controllers.getAllPropostasAdmin = async (req, res) => {
  try {
    const propostas = await proposta.findAll();
    res.status(200).json(propostas);
  } catch (error) {
    console.error('Erro ao buscar todas as propostas:', error);
    res.status(500).json({ message: 'Erro interno ao buscar propostas' });
  }
};

module.exports = controllers;
