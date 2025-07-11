const { remocao_estudante } = require('../models');

const controllers = {};

// GET: Buscar todas as remoções
controllers.getAllRemocoes = async (req, res) => {
  try {
    const remocoes = await remocao_estudante.findAll();
    res.status(200).json(remocoes);
  } catch (error) {
    console.error('Erro ao buscar remoções:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// GET: Buscar remoção por ID_REMOCAO
controllers.getRemocaoById = async (req, res) => {
  const idRemocao = req.params.id;
  try {
    const remocao = await remocao_estudante.findByPk(idRemocao);
    if (remocao) {
      res.status(200).json(remocao);
    } else {
      res.status(404).json({ message: 'Remoção não encontrada' });
    }
  } catch (error) {
    console.error('Erro ao buscar remoção:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// POST: Criar nova remoção
controllers.createRemocao = async (req, res) => {
  const { USER_ID, VALIDACAO_REMOCAO } = req.body;

  try {
    console.log("Body recebido:", req.body);

    const novaRemocao = await remocao_estudante.create({
      user_id: USER_ID,
      use_user_id: 1,
      validacao_remocao: VALIDACAO_REMOCAO
    });

    res.status(201).json(novaRemocao);
  } catch (error) {
    console.error("Erro ao criar remoção:", error);
    res.status(500).json({ message: "Erro interno no servidor" });
  }
};

// PUT: Atualizar remoção por ID_REMOCAO
controllers.updateRemocao = async (req, res) => {
  const idRemocao = req.params.id;
  const { ADM_USER_ID, ID_GESTOR_ADMIN, USER_ID, ID_ALUNO, VALIDACAO_REMOCAO } = req.body;
  try {
    const remocao = await remocao_estudante.findByPk(idRemocao);
    if (remocao) {
      remocao.ADM_USER_ID = ADM_USER_ID;
      remocao.ID_GESTOR_ADMIN = ID_GESTOR_ADMIN;
      remocao.USER_ID = USER_ID;
      remocao.ID_ALUNO = ID_ALUNO;
      remocao.VALIDACAO_REMOCAO = VALIDACAO_REMOCAO;
      await remocao.save();
      res.status(200).json(remocao);
    } else {
      res.status(404).json({ message: 'Remoção não encontrada' });
    }
  } catch (error) {
    console.error('Erro ao atualizar remoção:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

// DELETE: Remover remoção por ID_REMOCAO
controllers.deleteRemocao = async (req, res) => {
  const idRemocao = req.params.id;
  try {
    const remocao = await remocao_estudante.findByPk(idRemocao);
    if (remocao) {
      await remocao.destroy();
      res.status(200).json({ message: 'Remoção excluída com sucesso' });
    } else {
      res.status(404).json({ message: 'Remoção não encontrada' });
    }
  } catch (error) {
    console.error('Erro ao excluir remoção:', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
};

module.exports = controllers;
