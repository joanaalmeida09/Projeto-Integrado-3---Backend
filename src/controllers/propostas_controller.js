const {
  proposta,
  competencias_soft_skills,
  departamentos,
  tipocontrato,
  notificacoes
} = require('../models');

const controllers = {};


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

// ✅ GET todas as propostas
controllers.getAllPropostas = async (req, res) => {
  try {
    const propostas = await proposta.findAll({
      include: [
        {
          model: competencias_soft_skills,
          as: 'competencias'
        }
      ]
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

// ✅ Criar nova proposta
controllers.createProposta = async (req, res) => {
  // ⬅️ ADICIONA id_softskill ao destructuring
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas,
    id_softskill, id_empresa, submetido_por // <- AQUI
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

    // ✅ Associar softskill à proposta na tabela ponte
    if (id_softskill) {
      await novaProposta.setCompetencias([id_softskill]);
    }

    res.status(201).json(novaProposta);
  } catch (error) {
    console.error('Erro ao criar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao criar proposta' });
  }
};

// ✅ Atualizar proposta existente
controllers.updateProposta = async (req, res) => {
  const id_proposta = req.params.id;
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas,
    id_softskill, id_empresa, submetido_por // <- AQUI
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

    // ✅ Atualizar softskill associada
    if (id_softskill) {
      await propostaExistente.setCompetencias([id_softskill]);
    }

    // 🔁 Verifica se o campo "validada" é string "true"/"false" e converte
    const isValidada = validada === true || validada === "true";
    const isRejeitada = validada === false || validada === "false";

    // ✅ Notificação se for aprovada
    if (isValidada) {
      await notificacoes.create({
        user_id: user_id,
        titulonotificacao: "Proposta Aprovada",
        descricao: `A proposta "${titulo}" foi aprovada pelo administrador.`,
        alvo_notificacao: "empresa"
      });
    }

    // ❌ Notificação se for rejeitada
    if (isRejeitada) {
      await notificacoes.create({
        user_id: user_id,
        titulonotificacao: "Proposta Rejeitada",
        descricao: `A proposta "${titulo}" foi rejeitada pelo administrador.`,
        alvo_notificacao: "empresa"
      });
    }

    res.status(200).json(propostaExistente);
  } catch (error) {
    console.error('Erro ao atualizar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao atualizar proposta' });
  }
};

// ✅ Eliminar proposta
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

const aprovarProposta = async (req, res) => {
  try {
    const { id } = req.params;

    // Atualiza a proposta como validada
    const propostaAprovada = await proposta.findByPk(id);
    if (!propostaAprovada) return res.status(404).json({ message: 'Proposta não encontrada' });

    propostaAprovada.validada = true;
    await propostaAprovada.save();

    // Obter o user_id da empresa que criou a proposta
    const userIdEmpresa = propostaAprovada.user_id;

    // Criar a notificação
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

module.exports = controllers;
