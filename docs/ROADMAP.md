# SkillBridge Roadmap

Day 1 planning list. No GitHub issues existed when this was written; each item below is a candidate issue to create, label, and link back here.

## Now (docs and setup)

- [ ] docs: expand README (API reference, screenshots, deployment notes)
- [ ] chore: verify a fresh clone runs from README steps only (server + Client)
- [ ] chore: confirm `server/.env.example` stays secret-free and in sync with code
- [ ] docs: add contributing guide and license

## Next (correctness and security)

- [ ] fix: move client API base URL out of `Client/src/api/axios.js` into a Vite env var
- [ ] feat: decide AI provider story - Groq is active, OpenAI path is commented out; enable one cleanly or remove the dead path
- [ ] test: add unit/e2e coverage for auth, RBAC guard, projects, and goals
- [ ] chore: add CI (lint, build, test) for `server/` and `Client/`
- [ ] security: review JWT expiry/refresh, upload type/size limits, and CORS origins

## Later (features)

- [ ] feat: realtime notifications via Socket.IO (packages already present)
- [ ] feat: mentor matching / mentor-student workflow polish
- [ ] feat: goal progress analytics and reminders (Nodemailer is present)
- [ ] feat: search, filtering, and pagination for projects and goals
- [ ] docs: deployment runbook (client on Vercel; server hosting and env setup)
