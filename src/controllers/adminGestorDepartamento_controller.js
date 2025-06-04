const { admin_gestor_departamentos: ADMIN_GESTOR_DEPARTAMENTOS } = require('../models'); // Destructure correctly — Sequelize model name is lowercase
const bcrypt = require('bcryptjs'); 
const controllers = {};


controllers.getAllAgds = async (req, res) => {
  try {
    const agds = await ADMIN_GESTOR_DEPARTAMENTOS.findAll();
    res.status(200).json(agds);
  } catch (error) {
    console.error('Error fetching admin gestores de departamentos:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.getAgdById = async (req, res) => {
  const id_gestor_admin = req.params.id;
  try {
    const agd = await ADMIN_GESTOR_DEPARTAMENTOS.findByPk(id_gestor_admin);
    if (agd) {
      res.status(200).json(agd);
    } else {
      res.status(404).json({ message: 'Admin Gestor de Departamento not found' });
    }
  } catch (error) {
    console.error('Error fetching admin gestor de departamento:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.createAgd = async (req, res) => {
  const { user_id, email, password_hash, nome_user } = req.body;
  const hashed_passwd = bcrypt.hashSync(password_hash, 10);
  try {
    const newAgd = await ADMIN_GESTOR_DEPARTAMENTOS.create({ user_id, email, hashed_passwd, nome_user });
    res.status(201).json(newAgd);
  } catch (error) {
    console.error('Error creating admin gestor de departamento:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.updateAgd = async (req, res) => {
  const agdId = req.params.id;
  const { user_id, email, password_hash, nome_user } = req.body;
  try {
    const agd = await ADMIN_GESTOR_DEPARTAMENTOS.findByPk(agdId);
    if (agd) {
      agd.user_id = user_id;
      agd.email = email;
      agd.password_hash = password_hash;
      agd.nome_user = nome_user;
      await agd.save();
      res.status(200).json(agd);
    } else {
      res.status(404).json({ message: 'Admin Gestor de Departamento not found' });
    }
  } catch (error) {
    console.error('Error updating admin gestor de departamento:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

controllers.deleteAgd = async (req, res) => {
  const agdId = req.params.id;
  try {
    const agd = await ADMIN_GESTOR_DEPARTAMENTOS.findByPk(agdId);
    if (agd) {
      await agd.destroy();
      res.status(204).send(); // No content
    } else {
      res.status(404).json({ message: 'Admin Gestor de Departamento not found' });
    }
  } catch (error) {
    console.error('Error deleting admin gestor de departamento:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


module.exports = controllers;