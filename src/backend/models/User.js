const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,           // Pas deux comptes avec le même email
    validate: {
      isEmail: true         // Sequelize valide le format email
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
    // On ne stocke JAMAIS le mot de passe en clair ici
    // On stockera le hash bcrypt
  },
  role: {
    type: DataTypes.ENUM('user', 'admin'),
    defaultValue: 'user'
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: true
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = User;