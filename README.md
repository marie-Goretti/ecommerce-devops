# 🛒 Ecommerce DevOps App

Application e-commerce complète avec pipeline DevOps.

## Stack Technique
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **Infrastructure**: AWS (ECS, RDS, ECR)
- **CI/CD**: GitHub Actions
- **Containerisation**: Docker

## Lancement en local

### Prérequis
- Docker Desktop installé
- Node.js 18+

### Démarrage rapide
```bash
# Cloner le repo
git clone https://github.com/TON_USERNAME/ecommerce-devops.git
cd ecommerce-devops

# Lancer toute l'infrastructure
docker compose up -d

# L'app est disponible sur :
# Frontend : http://localhost:5173
# Backend  : http://localhost:3000
# API docs : http://localhost:3000/api/health
```

## Lancer les tests
```bash
cd src/backend
npm test
```

## Endpoints API
| Méthode | Route | Auth | Description |
|---------|-------|------|-------------|
| POST | /api/auth/register | Non | Créer un compte |
| POST | /api/auth/login | Non | Se connecter |
| GET | /api/auth/me | Oui | Profil connecté |
| GET | /api/products | Non | Liste produits |
| GET | /api/products/:id | Non | Détail produit |
| POST | /api/products | Admin | Créer produit |
| PUT | /api/products/:id | Admin | Modifier produit |
| DELETE | /api/products/:id | Admin | Supprimer produit |