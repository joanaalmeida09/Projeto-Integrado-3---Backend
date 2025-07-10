const { USER } = require('../models'); // Automatically loads models/index.js
const controllers = {};

// Optional sync — remove in production
// const sequelize = require('../DB/db');
// sequelize.sync();

controllers.getAllUsers = async (req, res) => {
  try {
    const users = await USER.findAll();
    res.status(200).json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.getUserById = async (req, res) => {
  const user_id = req.params.id;
  try {
    const user = await USER.findByPk(user_id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.createUser = async (req, res) => {
  const { email, password_hash, nome_user, Idade, roleid, Contacto } = req.body;

  try {
    const newUser = await USER.create({
      email,
      password_hash,
      nome_user,
      Idade,
      roleid,
      Contacto
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.updateUser = async (req, res) => {
  const userId = req.params.id;
  const { email, password_hash, nome_user, Idade, Contacto, profile_pic } = req.body;

  try {
    const user = await USER.findByPk(userId);
    if (user) {
      // Only update fields that are provided (not null/undefined)
      if (email !== undefined && email !== null) {
        user.email = email;
      }
      if (password_hash !== undefined && password_hash !== null) {
        user.password_hash = password_hash;
      }
      if (nome_user !== undefined && nome_user !== null) {
        user.nome_user = nome_user;
      }
      if (Idade !== undefined && Idade !== null) {
        user.Idade = Idade;
      }
      if (Contacto !== undefined && Contacto !== null) {
        user.Contacto = Contacto;
      }
      if(profile_pic !== undefined && profile_pic !== null) {
        user.profile_pic = profile_pic;
      }
      await user.save();
      res.status(200).json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await USER.findByPk(userId);
    if (user) {
      await user.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.login = async (req, res) => {
  // Sanear os dados recebidos
  const email = req.body.email?.trim();
  const password_hash = req.body.password_hash?.trim();

  try {
    const user = await USER.findOne({
      where: {
        email,
        password_hash
      }
    });

    console.log('Tentativa de login:', { email, password_hash });
    console.log('Utilizador encontrado:', user);

    if (user) {
      res.status(200).send(user);
    } else {
      console.warn('Login falhou: Utilizador não encontrado com email e password fornecidos');
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


module.exports = controllers;
