require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');
const { User, Product, CartItem } = require('./models');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // Tester la connexion à la DB
    await sequelize.authenticate();
    console.log('✅ Connexion PostgreSQL OK');

    // Synchroniser les modèles (crée les tables si elles n'existent pas)
    // En prod, on utiliserait des migrations à la place
    await sequelize.sync({ alter: true });
    console.log('✅ Tables synchronisées');

    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('❌ Impossible de démarrer:', error);
    process.exit(1);
  }
}

startServer();