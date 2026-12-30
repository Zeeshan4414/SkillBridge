# SkillBridge

SkillBridge is a full-stack project and goal management app. Users can create and manage projects, track goals, and receive in-app notifications.

Status: deployed on Vercel. Client: https://skillbridge-client.vercel.app — Server API: https://skillbridge-server.vercel.app (health check: https://skillbridge-server.vercel.app/health). See [docs/ROADMAP.md](docs/ROADMAP.md) for the roadmap issue list.

## Tech stack

- Server: NestJS 11, TypeScript, Express platform
- Database: MongoDB via Mongoose (`@nestjs/mongoose`)
- Auth: JWT (`@nestjs/jwt`, Passport JWT/local), bcrypt password hashing
- Authorization: role-based access control (RBAC) - `admin`, `mentor`, `student`; roles guard/decorator
- Uploads: Multer file uploads with Cloudinary storage
- Notifications: in-app notifications module
- AI: Groq SDK is the active provider for goal suggestions (`GROQ_API_KEY`); the `openai` package and `OPENAI_API_KEY` path are present but commented out in `server/src/open-ai/`
- Client: React 19, Vite 6, React Router, Axios, Tailwind CSS 4, Framer Motion
- Other: Socket.IO packages, Nodemailer, class-validator/class-transformer

## Repository layout

- `Client/` - React + Vite frontend (`src/api/axios.js` uses `VITE_API_URL`, falling back to `http://localhost:3000`)
- `server/` - NestJS API (`src/`: auth, users, projects, goals, mentors, notifications, uploads, open-ai, common, config)
- `docs/` - roadmap and project notes

## Getting started

Prerequisites: Node.js, npm, and a MongoDB connection string.

Server:

    cd server
    npm install
    cp .env.example .env
    npm run start:dev

Fill in real values in `server/.env`; never commit it. The API runs on `http://localhost:3000` (`PORT`, default 3000). Set `CLIENT_ORIGIN` to the client origin allowed by CORS (default `http://localhost:5173`); credentials are enabled.

Client:

    cd Client
    npm install
    cp .env.example .env
    npm run dev

Set `VITE_API_URL` in `Client/.env` to the API base URL (default `http://localhost:3000`); never commit `.env`. The client runs on `http://localhost:5173`. Restart the dev server after changing env values.

## Environment variables

See [`server/.env.example`](server/.env.example) for placeholders only (no secrets): `PORT`, `CLIENT_ORIGIN` (default `http://localhost:5173`), `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `GROQ_API_KEY`, `OPENAI_API_KEY` (optional, commented path), `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. See [`Client/.env.example`](Client/.env.example) for the client placeholder: `VITE_API_URL` (default `http://localhost:3000`). Env files are covered by `.gitignore`.

## Scripts

- Server: `start:dev`, `build`, `start:prod`, `test`, `test:e2e`, `lint`
- Client: `dev`, `build`, `preview`, `lint`

## Features (current modules)

- Auth and users with JWT and RBAC (`admin` / `mentor` / `student`)
- Projects and goals management
- Mentors module
- File uploads (Multer + Cloudinary)
- In-app notifications
- AI-assisted goal suggestions via Groq (OpenAI path present but disabled)

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md). TODO: link each item to a GitHub issue once created.

## TODO

- [ ] API reference (endpoints, examples)
- [ ] Screenshots / demo walkthrough
- [ ] Deployment notes
- [ ] Contributing guide and license
