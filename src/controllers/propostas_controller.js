const { proposta, competencias_soft_skills, USER } = require('../models'); // importa os modelos corretamente

const controllers = {};

controllers.getAllPropostas = async (req, res) => {
  try {
    const propostas = await proposta.findAll();
    res.status(200).json(propostas);
  } catch (error) {
    console.error('Error fetching propostas:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.getPropostaById = async (req, res) => {
  const id_proposta = req.params.id;

  try {
    const proposta2 = await proposta.findByPk(id_proposta, {
      include: [
        {
          model: competencias_soft_skills,
          as: 'competencias'
        },
        {
          model: USER,
          as: 'criador', // vamos definir isso no associate abaixo
          attributes: ['email']
        }
      ]
    });

    if (proposta2) {
      res.status(200).json(proposta2);
    } else {
      res.status(404).json({ message: 'Proposta not found' });
    }
  } catch (error) {
    console.error('Error fetching proposta:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.createProposta = async (req, res) => {
  const { USER_ID, USE_USER_ID, ID_TIPOPROPOSTA, ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA, PHOTO_PATH } = req.body;
  try {
    const newProposta = await proposta.create({
      id_proposta: null,
      user_id: USER_ID,
      use_user_id: USE_USER_ID,
      id_tipoproposta: ID_TIPOPROPOSTA,
      id_tipocontrato: ID_TIPOCONTRATO,
      titulo: TITULO,
      localtrabalho: LOCALTRABALHO,
      descricao: DESCRICAO,
      contactoentrevista: CONTACTOENTREVISTA,
      validada: VALIDADA,
      photo_path: PHOTO_PATH
    });
    res.status(201).json(newProposta);
  } catch (error) {
    console.error('Error creating proposta:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.updateProposta = async (req, res) => {
  const id_proposta = req.params.id;
  const { USER_ID, ID_GESTOR_ADMIN, ID_EMPRESA, ID_TIPOPROPOSTA, ID_TIPOCONTRATO, TITULO, LOCALTRABALHO, DESCRICAO, CONTACTOENTREVISTA, VALIDADA } = req.body;
  try {
    const proposta2 = await proposta.findByPk(id_proposta);
    if (proposta2) {
      await proposta2.update({
        USER_ID,
        ID_GESTOR_ADMIN,
        ID_EMPRESA,
        ID_TIPOPROPOSTA,
        ID_TIPOCONTRATO,
        TITULO,
        LOCALTRABALHO,
        DESCRICAO,
        CONTACTOENTREVISTA,
        VALIDADA
      });
      res.status(200).json(proposta2);
    } else {
      res.status(404).json({ message: 'Proposta not found' });
    }
  } catch (error) {
    console.error('Error updating proposta:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.deleteProposta = async (req, res) => {
  const id_proposta = req.params.id;
  try {
    const propostaD = await proposta.findByPk(id_proposta);
    if (propostaD) {
      await propostaD.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Proposta not found' });
    }
  } catch (error) {
    console.error('Error deleting proposta:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = controllers;
