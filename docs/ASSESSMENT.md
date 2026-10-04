# PROJECT ASSESSMENT — M'Sila Motel Management System

Generated: 2026-10-04
Repository: https://github.com/layachibeddingalafrsha-hash/motel

## CURRENT ARCHITECTURE

- Repository contains only `motel.md` (the 20-step specification) and `.gitattributes`.
- No `package.json`, no source code, no framework scaffolding exists.
- No environment files, database config, or CI present.
- Git history: single commit `4ed63e6 Initial commit`.
- Branch: `main`, up-to-date with `origin/main`.

Verdict: **Green-field / empty repo**. No existing functionality to preserve or refactor.

## PROPOSED ARCHITECTURE

Monorepo with two top-level workspaces:

```
motel/
├── frontend/          # Next.js 14 + App Router + TypeScript + Tailwind CSS
│   ├── app/           # routes (admin, registration, login)
│   ├── components/    # atoms / molecules / organisms / templates
│   ├── features/      # auth, clients, rooms, stays, registration
│   ├── lib/           # api client, auth helpers
│   ├── hooks/         # shared hooks
│   └── ...
├── backend/           # Express + TypeScript + Mongoose + Cloudinary
│   └── src/
│       ├── config/    # db, cloudinary, env
│       ├── models/    # Admin, Client, Room, Stay
│       ├── routes/    # auth, clients, rooms, stays, registration
│       ├── controllers/
│       ├── services/  # business rules (dedup, availability, lifecycle)
│       ├── middleware/# auth, error, validation, upload
│       ├── validators/
│       └── utils/
├── .env.example
├── .gitignore
└── docs/
```

### Data flow

```
Browser (Next.js) → Express REST API → MongoDB Atlas / Cloudinary
```

- Frontend never holds MongoDB or Cloudinary secrets.
- All business-critical validation on backend.
- JWT httpOnly cookie + Authorization header pattern for admin auth.

## FILES TO KEEP

- `motel.md` — specification (reference only)
- `.gitattributes` — keep as-is

## FILES TO REFACTOR

- None — no existing code to refactor.

## FILES TO CREATE

### Step 2-3 (infra)
- `.gitignore`, `.env.example`, `README.md`
- `frontend/` — Next.js scaffold (package.json, tsconfig, tailwind, app layout)
- `backend/` — Express scaffold (package.json, tsconfig, src/app.ts, src/server.ts)

### Step 4-5 (domain)
- `backend/src/models/{Admin,Client,Room,Stay}.ts`
- `backend/src/services/*` — dedup, availability checks

### Step 6-7 (auth + foundation)
- `backend/src/middleware/auth.ts`, `errorHandler.ts`
- `backend/src/routes/auth.ts`, `backend/src/controllers/authController.ts`

### Step 8-13 (APIs + rules)
- CRUD routes/controllers for clients, rooms, stays
- Overlap detection, check-in/out lifecycle, Cloudinary upload

### Step 14-18 (UI)
- Atomic Design components (atoms → templates)
- Feature folders, admin dashboard, client/room/stay pages, public registration form

### Step 19-20 (hardening)
- Security middleware, validation, tests, build verification

## RISK NOTES

- Keep implementation simple; motel is small-scale — avoid enterprise over-engineering.
- Returning-client invariant (Client 1—* Stay via documentType+documentNumber) is highest-risk business rule; enforce in service layer with normalized comparison.
- Room double-booking prevention requires DB-level overlap query, not just in-memory status check.

---
Assessment approved — proceeding to Step 2.
