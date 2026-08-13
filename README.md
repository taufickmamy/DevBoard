# DevBoard

**DevBoard** est une plateforme de **Job Board full-stack** permettant aux recruteurs de publier des offres d'emploi tech et aux candidats d'y postuler en quelques clics, avec un suivi complet du statut de chaque candidature.

Développé dans le cadre d'une recherche de stage, ce projet illustre une architecture backend modulaire (NestJS), une base de données relationnelle (PostgreSQL via Prisma) et une interface moderne et responsive (React + TypeScript + TailwindCSS).

---

## ✨ Fonctionnalités clés

| Espace | Fonctionnalités |
| --- | --- |
| **Candidat** | Créer un compte, parcourir les offres, filtrer par mots-clés / technos / type de contrat / localisation, postuler avec un lien CV, suivre ses candidatures (tableau de bord) |
| **Recruteur** | Publier une offre, supprimer ses offres, consulter les candidatures reçues, faire évoluer le statut des candidats |
| **Sécurité** | Authentification JWT, mots de passe hachés (bcrypt), protection des routes par rôle (`CANDIDATE` / `RECRUITER`) |
| **Recherche** | Filtres dynamiques côté API (`search`, `contractType`, `tags`, `location`) avec pagination |

### Suivi des candidatures (statuts)

Les recruteurs font évoluer le statut d'une candidature ; le candidat voit la couleur de son badge changer en temps réel :

- 🟦 **APPLIED** — Candidature envoyée *(bleu)*
- 🟨 **INTERVIEW** — Entretien *(jaune)*
- 🟩 **ACCEPTED** — Acceptée *(vert)*
- 🟥 **REJECTED** — Refusée *(rouge)*

---

## 🛠 Stack technique

| Couche | Technologie |
| --- | --- |
| Frontend | React 18, TypeScript, TailwindCSS, Vite, React Router, Axios |
| Backend | NestJS, Passport.js (JWT), class-validator |
| Base de données | PostgreSQL 16, Prisma ORM |
| Outillage | Docker Compose, bcrypt |

---

## 🏗 Architecture du projet

```
DevBoard/
├── backend/                  # API NestJS
│   ├── prisma/
│   │   ├── schema.prisma     # Modèles, relations, index
│   │   └── seed.ts           # Données de démonstration
│   └── src/
│       ├── auth/             # Register/Login, JWT, Guards de rôle
│       ├── jobs/             # CRUD offres + filtres dynamiques
│       ├── applications/     # Candidatures + suivi de statut
│       ├── users/            # Accès aux utilisateurs
│       └── prisma/           # Service Prisma (connexion BDD)
├── frontend/                 # Application React (Vite)
│   └── src/
│       ├── api/              # Client Axios + services
│       ├── context/          # AuthContext (JWT, session)
│       ├── components/       # Navbar, ProtectedRoute, JobCard, filtres…
│       └── pages/            # Offres, connexion, inscription, tableaux de bord
└── docker-compose.yml        # PostgreSQL en local
```

---

## 🚀 Guide de démarrage rapide

### Prérequis

- [Node.js](https://nodejs.org) ≥ 18
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou un PostgreSQL local)
- [npm](https://www.npmjs.com/)

### 1. Démarrer la base de données

```bash
docker compose up -d
```

> Sans Docker : créez une base PostgreSQL nommée `devboard` et adaptez `DATABASE_URL` dans `backend/.env`.

### 2. Backend (NestJS)

```bash
cd backend
npm install
cp .env.example .env          # configurez DATABASE_URL et JWT_SECRET
npx prisma migrate dev        # crée les tables
npm run prisma:seed           # (optionnel) données de démo
npm run start:dev             # http://localhost:3000/api
```

### 3. Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

Le serveur Vite proxifie les appels `/api` vers `http://localhost:3000` (aucune config CORS nécessaire).

---

## 🔑 Comptes de démonstration (seed)

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| Recruteur | `recruiter@devboard.com` | `password123` |
| Candidat | `candidate@devboard.com` | `password123` |

---

## 📚 API — Aperçu

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Inscription |
| `POST` | `/api/auth/login` | Public | Connexion (renvoie le JWT) |
| `GET` | `/api/jobs` | Public | Liste des offres (filtres + pagination) |
| `GET` | `/api/jobs/:id` | Public | Détail d'une offre |
| `POST` | `/api/jobs` | Recruteur | Créer une offre |
| `DELETE` | `/api/jobs/:id` | Recruteur (propriétaire) | Supprimer une offre |
| `POST` | `/api/applications` | Candidat | Postuler |
| `GET` | `/api/applications/me` | Candidat | Mes candidatures |
| `GET` | `/api/applications/recruiter` | Recruteur | Candidatures reçues |
| `PATCH` | `/api/applications/:id/status` | Recruteur (propriétaire) | Changer le statut |

### Exemple de filtres d'offres

```
GET /api/jobs?search=react&contractType=CDI&location=Paris&tags=typescript,node.js&page=1&limit=10
```

---

## 🧰 Scripts utiles

**Backend** (`backend/`)

```bash
npm run build          # Compilation TypeScript
npm run start:dev      # Démarrage en mode watch
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

**Frontend** (`frontend/`)

```bash
npm run dev            # Serveur de dev (Vite)
npm run build          # Compilation + build de production
npm run preview        # Prévisualisation du build
```

---

## 📄 Licence

Projet éducatif réalisé dans le cadre d'une recherche de stage. Libre de réutilisation avec mention de l'auteur.
