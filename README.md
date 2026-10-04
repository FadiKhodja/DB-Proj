# M'Sila Motel — Management System

Production-ready motel management for a small motel in **M'Sila, Algeria**.

## Stack

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS — Atomic Design + feature folders
- **Backend:** Express + TypeScript + Mongoose (MongoDB Atlas) + Cloudinary — REST API
- **Auth:** JWT (httpOnly-ready), bcrypt

## Quick start

```bash
cp .env.example .env        # fill in MONGODB_URI, JWT_SECRET, Cloudinary keys
# Backend
cd backend && npm install && npm run dev   # http://localhost:5000
# Frontend (new terminal)
cd frontend && npm install && npm run dev  # http://localhost:3000
```

Seed an admin + sample rooms:

```bash
cd backend
npm run seed
# default admin: admin@msila.dz / Admin123!
```

## Project structure

```
frontend/
  app/            # routes (login, register, admin/*)
  components/     # atoms / molecules / organisms / templates
  features/       # auth, clients, rooms, stays, registration
  lib/            # api client, auth helpers
backend/
  src/
    config/       # env, db, cloudinary
    models/       # Admin, Client, Room, Stay
    routes/       # auth, clients, rooms, stays, registration
    controllers/  # request handling
    services/     # business rules
    middleware/   # auth, errors, upload, validation
    validators/   # zod schemas
```

See `motel.md` for the full 20-step specification and `docs/ASSESSMENT.md` for the initial architecture assessment.
