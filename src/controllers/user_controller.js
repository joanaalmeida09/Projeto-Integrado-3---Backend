const { USER } = require('../models');
const controllers = {};

// GET todos os utilizadores
controllers.getAllUsers = async (req, res) => {
  try {
    const users = await USER.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.error('Erro ao buscar utilizadores:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// GET utilizador por ID
controllers.getUserById = async (req, res) => {
  const user_id = req.params.id;
  try {
    const user = await USER.findByPk(user_id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: 'Utilizador não encontrado' });
    }
  } catch (error) {
    console.error('Erro ao buscar utilizador:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// POST criar novo utilizador
controllers.createUser = async (req, res) => {
  const {
    email,
    password_hash,
    nome_user,
    Idade,
    roleid,
    contacto,
    perfil_visivel,
    status_aluno // <- novo no create (opcional)
  } = req.body;

  try {
    const newUser = await USER.create({
      email,
      password_hash,
      nome_user,
      Idade,
      roleid,
      contacto,
      ...(perfil_visivel !== undefined ? { perfil_visivel: !!perfil_visivel } : {}),
      ...(status_aluno !== undefined ? { status_aluno } : {}) // <- apenas se vier no body
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Erro ao criar utilizador:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// PUT atualizar utilizador
controllers.updateUser = async (req, res) => {
  const userId = req.params.id;
  const {
    email,
    password_hash,
    nome_user,
    Idade,
    contacto,
    profile_pic,
    perfil_visivel,
    status_aluno // <- novo no update (opcional)
  } = req.body;

  try {
    const user = await USER.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'Utilizador não encontrado' });
    }

    if (email !== undefined) user.email = email;
    if (password_hash !== undefined) user.password_hash = password_hash;
    if (nome_user !== undefined) user.nome_user = nome_user;
    if (Idade !== undefined) user.Idade = Idade;
    if (contacto !== undefined) user.contacto = contacto;
    if (profile_pic !== undefined) user.profile_pic = profile_pic;
    if (perfil_visivel !== undefined) user.perfil_visivel = !!perfil_visivel;
    if (status_aluno !== undefined) user.status_aluno = status_aluno; // <- só isto é novo

    await user.save();
    res.status(200).json(user);
  } catch (error) {
    console.error('Erro ao atualizar utilizador:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// DELETE utilizador
controllers.deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await USER.findByPk(userId);
    if (user) {
      await user.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Utilizador não encontrado' });
    }
  } catch (error) {
    console.error('Erro ao eliminar utilizador:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// POST login
controllers.login = async (req, res) => {
  const email = req.body.email?.trim();
  const password_hash = req.body.password_hash?.trim();

  try {
    const user = await USER.findOne({
      where: { email, password_hash }
    });

    if (user) {
      res.status(200).send(user);
    } else {
      res.status(404).json({ message: 'Utilizador não encontrado' });
    }
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

// PUT /users/:id/visibilidade
controllers.updateVisibilidade = async (req, res) => {
  try {
    const { id } = req.params;
    const { visivel } = req.body;

    const user = await USER.findByPk(id);
    if (!user) return res.status(404).json({ message: 'Utilizador não encontrado' });

    user.perfil_visivel = !!visivel;
    await user.save();

    res.status(200).json({ ok: true, perfil_visivel: user.perfil_visivel });
  } catch (error) {
    console.error('Erro ao atualizar visibilidade:', error);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
};

module.exports = controllers;
