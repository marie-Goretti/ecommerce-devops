const request = require('supertest');
const app = require('../app');
const sequelize = require('../config/database');
const { User } = require('../models');

// Avant tous les tests : sync DB de test
beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  await sequelize.sync({ force: true }); // Recrée les tables proprement
});

// Après tous les tests : fermer la connexion
afterAll(async () => {
  await sequelize.close();
});

describe('Auth API', () => {
  
  describe('POST /api/auth/register', () => {
    it('doit créer un compte et retourner un token', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'test@example.com',
          password: 'password123',
          firstName: 'Jean',
          lastName: 'Dupont'
        });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe('test@example.com');
      expect(res.body.user).not.toHaveProperty('password'); // Jamais renvoyer le mdp !
    });

    it('doit refuser un email déjà utilisé', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(res.status).toBe(409);
    });

    it('doit refuser un mot de passe trop court', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ email: 'autre@example.com', password: '123' });

      expect(res.status).toBe(400);
    });
  });

  describe('POST /api/auth/login', () => {
    it('doit retourner un token avec les bons identifiants', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'password123' });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
    });

    it('doit refuser un mauvais mot de passe', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'test@example.com', password: 'mauvais' });

      expect(res.status).toBe(401);
    });
  });
});