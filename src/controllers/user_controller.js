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
  const { email, password_hash, nome_user, Idade, roleid, contacto } = req.body;

  try {
    const newUser = await USER.create({
      email,
      password_hash,
      nome_user,
      Idade,
      roleid,
      contacto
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
  const { email, password_hash, nome_user, Idade, contacto, profile_pic } = req.body;

  try {
    const user = await USER.findByPk(userId);
    if (user) {
      if (email !== undefined) user.email = email;
      if (password_hash !== undefined) user.password_hash = password_hash;
      if (nome_user !== undefined) user.nome_user = nome_user;
      if (Idade !== undefined) user.Idade = Idade;
      if (contacto !== undefined) user.contacto = contacto;
      if (profile_pic !== undefined) user.profile_pic = profile_pic;

      await user.save();
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: 'Utilizador não encontrado' });
    }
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
      where: {
        email,
        password_hash
      }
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

module.exports = controllers;
