---
name: Express Blog Intro - Workspace Instructions
description: "Guidance for developing the Express Blog Intro exercise (routes, posts, static assets, testing)."
---

# Express Blog Intro — Workspace Instructions

Project goal: implement a small Express.js API for a personal blog used in exercises. Keep changes minimal and focused on the learning objectives.

Tech stack:
- Node.js + Express

Conventions:
- Source files in a `src/` folder.
- Serve static images from `public/images/` using `express.static()`.
- Keep post data in a simple in-memory array or a single JSON file for the exercise.

Core endpoints:
- `GET /` — respond with the string "Server del mio blog".
- `GET /bacheca` — return JSON array of posts (each post: `title`, `content`, `image`, `tags`).

Run / setup suggestions:
- Initialize project: `npm init -y`
- Install Express: `npm install express`
- Start script placeholder in `package.json`: `node ./src/index.js`

Testing:
- Use Postman or curl to test endpoints. Example: `curl http://localhost:3000/bacheca`

Development notes:
- Keep routes simple and well-named.
- Return consistent JSON shapes for API endpoints.
- Include short examples in `README.md` when adding new routes.

Example agent prompts:
- "Create the Express project skeleton with `src/index.js`, `src/routes.js`, and static `public/images` folder."
- "Implement `GET /bacheca` returning 5 example posts as JSON."
