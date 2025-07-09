<<<<<<< Updated upstream
const Sequelize = require('sequelize');
=======
const { proposta, competencias_soft_skills } = require('../models');
>>>>>>> Stashed changes

module.exports = function (sequelize, DataTypes) {
  const Proposta = sequelize.define('proposta', {
    id_proposta: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    use_user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'USER',
        key: 'user_id'
      }
    },
    id_tipoproposta: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipoproposta',
        key: 'id_tipoproposta'
      }
    },
    id_tipocontrato: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'tipocontrato',
        key: 'id_tipocontrato'
      }
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    localtrabalho: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    descricao: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    contactoentrevista: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    photo_path: {
      type: DataTypes.STRING(300),
      allowNull: true
    },
    validada: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },
    prazo_candidatura: {
      type: DataTypes.DATE,
      allowNull: true
    },
    id_departamento: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    competencias_tecnicas: {
      type: DataTypes.STRING(500),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'proposta',
    schema: 'public',
    timestamps: false,
    indexes: [
      {
        name: "aluno_proposta_fk",
        fields: [{ name: "use_user_id" }]
      },
      {
        name: "pk_proposta",
        unique: true,
        fields: [{ name: "id_proposta" }]
      },
      {
        name: "proposta_pk",
        unique: true,
        fields: [{ name: "id_proposta" }]
      },
      {
        name: "proposta_tipocontrato_fk",
        fields: [{ name: "id_tipocontrato" }]
      },
      {
        name: "proposta_tipoproposta_fk",
        fields: [{ name: "id_tipoproposta" }]
      },
      {
        name: "validarproposta_fk",
        fields: [{ name: "user_id" }]
      }
    ]
  });

<<<<<<< Updated upstream
  // ✅ Associações definidas dentro de .associate
  Proposta.associate = function(models) {
    Proposta.belongsToMany(models.competencias_soft_skills, {
      through: 'proposta_competencias',
      as: 'competencias',
      foreignKey: 'id_proposta',
      otherKey: 'id_competencia_skill'
    });

    Proposta.belongsTo(models.USER, {
      foreignKey: 'user_id',
      as: 'criador'
    });

    Proposta.belongsTo(models.departamentos, {
      foreignKey: 'id_departamento',
      as: 'departamento'
    });

    // Se quiseres também associar o aluno
    Proposta.belongsTo(models.USER, {
      foreignKey: 'use_user_id',
      as: 'aluno'
    });
=======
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
      competencias_tecnicas: p.competencias_tecnicas,
      contactoentrevista: p.contactoentrevista,
      email: p.email,
      photo_path: p.photo_path,
      id_departamento: p.id_departamento,
      id_softskill: p.competencias[0]?.id_competencia_skill || null
    }));

    res.status(200).json(resultado);
  } catch (error) {
    console.error('Error fetching propostas:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


controllers.getPropostaById = async (req, res) => {
  try {
    const id = req.params.id;

    const propostaEncontrada = await proposta.findByPk(id, {
      include: [{
        model: competencias_soft_skills,
        as: 'competencias',
      }]
    });

    if (!propostaEncontrada) {
      return res.status(404).json({ message: 'Proposta não encontrada' });
    }

    res.json({
      id_proposta: propostaEncontrada.id_proposta,
      titulo: propostaEncontrada.titulo,
      descricao: propostaEncontrada.descricao,
      id_tipocontrato: propostaEncontrada.id_tipocontrato,
      localtrabalho: propostaEncontrada.localtrabalho,
      prazo_candidatura: propostaEncontrada.prazo_candidatura,
      competencias_tecnicas: propostaEncontrada.competencias_tecnicas,
      contactoentrevista: propostaEncontrada.contactoentrevista,
      email: propostaEncontrada.email,
      photo_path: propostaEncontrada.photo_path,
      id_departamento: propostaEncontrada.id_departamento,
      id_softskill: propostaEncontrada.competencias[0]?.id_competencia_skill || null
    });
  } catch (error) {
    console.error("Erro ao buscar proposta:", error);
    res.status(500).json({ message: 'Erro interno ao buscar proposta' });
  }
};

controllers.createProposta = async (req, res) => {
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas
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
      competencias_tecnicas
    });

    res.status(201).json(novaProposta);
  } catch (error) {
    console.error('Erro ao criar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao criar proposta' });
  }
};

controllers.updateProposta = async (req, res) => {
  const id_proposta = req.params.id;
  const {
    user_id, use_user_id, id_tipoproposta, id_tipocontrato,
    titulo, localtrabalho, descricao, contactoentrevista,
    validada, photo_path, prazo_candidatura,
    id_departamento, email, competencias_tecnicas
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
      competencias_tecnicas
    });

    res.status(200).json(propostaExistente);
  } catch (error) {
    console.error('Erro ao atualizar proposta:', error);
    res.status(500).json({ message: 'Erro interno ao atualizar proposta' });
  }
};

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
>>>>>>> Stashed changes

    // Poderias adicionar tipoproposta e tipocontrato se quiseres expandir
  };

  return Proposta;
};
