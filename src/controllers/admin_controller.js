const { admin: ADMIN } = require('../models'); // Destructure correctly — Sequelize model name is lowercase
const bcrypt = require('bcryptjs');
const controllers = {};

// Get all admins
controllers.getAllAdmins = async (req, res) => {
  try {
    const admins = await ADMIN.findAll();
    res.status(200).json(admins);
  } catch (error) {
    console.error('Error fetching admins:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Get a single admin by ID
controllers.getAdminById = async (req, res) => {
  const admin_id = req.params.id;
  try {
    const admin = await ADMIN.findByPk(admin_id);
    if (admin) {
      res.status(200).json(admin);
    } else {
      res.status(404).json({ message: 'Admin not found' });
    }
  } catch (error) {
    console.error('Error fetching admin:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Create a new admin
controllers.createAdmin = async (req, res) => {
  const { user_id, email, password_hash, nome_user } = req.body;
  const hashedPassword = bcrypt.hashSync(password_hash, 10); // Hash the password
  try {
    const newAdmin = await ADMIN.create({ user_id, email, hashedPassword, nome_user });
    res.status(201).json(newAdmin);
  } catch (error) {
    console.error('Error creating admin:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Update an existing admin
controllers.updateAdmin = async (req, res) => {
  const adminId = req.params.id;
  const { user_id, email, password_hash, nome_user } = req.body;
  try {
    const admin = await ADMIN.findByPk(adminId);
    if (admin) {
      admin.user_id = user_id;
      admin.email = email;
      admin.password_hash = password_hash;
      admin.nome_user = nome_user;
      await admin.save();
      res.status(200).json(admin);
    } else {
      res.status(404).json({ message: 'Admin not found' });
    }
  } catch (error) {
    console.error('Error updating admin:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Delete an admin
controllers.deleteAdmin = async (req, res) => {
  const adminId = req.params.id;
  try {
    const admin = await ADMIN.findByPk(adminId);
    if (admin) {
      await admin.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Admin not found' });
    }
  } catch (error) {
    console.error('Error deleting admin:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = controllers;
