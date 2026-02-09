# Interview Planner API Backend (Express + PostgreSQL)

Overview
- Backend API scaffold for module/submodule/note management using Express.js with TypeScript and PostgreSQL.
- Includes: DB connection, migrations, models, repositories, services, controllers, and routes.
- Easy to extend toward Phase 1 MVP endpoints and beyond.

Getting started
- Copy .env.example to .env and set DB connection details.
- Install dependencies: npm install
- Run: npm run dev
- Open http://localhost:3000/api/modules (example) to interact with API.

Notes
- This backend is designed as a foundation; authentication and full validation can be added in later phases.
- The data layer currently uses a simple, maintained PostgreSQL pool with basic create tables if not exist logic.

Directory layout (high level)
- src/db: DB connection and migrations
- src/models: (types) Module, Submodule, Note
- src/repositories: Data access layer for each entity
- src/services: Business logic wrappers
- src/controllers: Express route handlers
- src/server.ts: App bootstrap
- src/types.ts: shared TypeScript types (optional) 
