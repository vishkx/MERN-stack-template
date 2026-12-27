# MERN stack template

[![build](https://github.com/vishkx/MERN-stack-template/actions/workflows/build.yml/badge.svg)](https://github.com/vishkx/MERN-stack-template/actions/workflows/build.yml)
[![npm](https://img.shields.io/npm/v/create-mern-stack-template)](https://www.npmjs.com/package/create-mern-stack-template)
[![License: MIT](https://img.shields.io/github/license/vishkx/MERN-stack-template)](LICENSE)

A full-stack starter with MongoDB, Express and React, with sign-up and login in place. It runs on [Bun](https://bun.com), which takes the place of Node.js and npm.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/start-page-dark.png" />
  <img src=".github/assets/start-page-light.png" alt="The start page: a live request through the stack, with the logo and version of each tool below it" />
</picture>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/lighthouse-dark.png" />
    <img src=".github/assets/lighthouse-light.png" width="480" alt="Lighthouse scores on desktop: performance 100, accessibility 100, best practices 100 and SEO 100" />
  </picture>
  <br />
  Lighthouse scores for the start page on desktop, measured locally in December 2026. On mobile, performance is 99 and the rest are 100.
</p>

## What's included

| Part     | Tools                                                                                                                                               |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend  | [Express 5](https://expressjs.com), [Mongoose 9](https://mongoosejs.com), JSON Web Tokens                                                           |
| Frontend | [React 19](https://react.dev), [Vite 8](https://vite.dev), [React Router 8](https://reactrouter.com), [Redux Toolkit](https://redux-toolkit.js.org) |
| Styling  | [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com), with light and dark themes                                        |
| Checks   | Bun's test runner, ESLint and Prettier                                                                                                              |

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer, and [MongoDB](https://www.mongodb.com/docs/manual/installation/) 4.4 or newer.

```bash
bun create mern-stack-template my-app
cd my-app
bun install
cp backend/.env.example backend/.env
```

In `backend/.env`, set `MONGO_URL` to your database and `JWT_SECRET` to a long random value. Make sure MongoDB is running, then start both parts:

```bash
bun run dev
```

The app opens at http://localhost:5173 and the API runs at http://localhost:3000. If `MONGO_URL` is empty, the app still starts, but sign-up and login don't work.

If you use npm, run `npm create mern-stack-template my-app` instead of the first command.

## Scripts

Run these from the project's root folder.

| Command          | What it does                                          |
| ---------------- | ----------------------------------------------------- |
| `bun run dev`    | Starts the backend and frontend together              |
| `bun run server` | Starts only the backend                               |
| `bun run client` | Starts only the frontend                              |
| `bun run build`  | Builds the frontend into `frontend/dist`              |
| `bun run start`  | Serves the API and the built frontend from one server |
| `bun run test`   | Runs the backend and page tests                       |
| `bun run lint`   | Checks the code with ESLint                           |
| `bun run format` | Formats the code with Prettier                        |

To check your build with Lighthouse, run `bun run build` and `bun run start`, then open Lighthouse in Chrome's DevTools.

## API

| Method and path              | What it does                                                           | Needs            |
| ---------------------------- | ---------------------------------------------------------------------- | ---------------- |
| `GET /api/v1/users/list`     | Returns the demo list                                                  | Nothing          |
| `POST /api/v1/auth/register` | Creates a user from `name`, `email`, `password`, `phone` and `address` | Nothing          |
| `POST /api/v1/auth/login`    | Returns the user and a token that lasts 7 days                         | Nothing          |
| `POST /api/v1/auth/test`     | Example of an admin route                                              | An admin's token |

Send the token as `Authorization: Bearer <token>`. To make someone an admin, set their `role` to `1` in the database.

## Project structure

```text
backend/
  config/db.js     Database connection
  controllers/     What each route does
  helpers/         Password hashing
  middlewares/     Sign-in and admin checks
  models/          Mongoose models
  routes/          Route definitions
  test/            Backend tests
  app.js           Express app
  server.js        Starts the server
frontend/test/     Page tests
frontend/src/
  components/ui/   shadcn/ui components, yours to edit
  lib/             Axios client and helpers
  pages/           One file per page
  store/slices/    Redux state, one slice per feature
```

In development, Vite passes `/api` requests to the backend. Set `VITE_PROXY_TARGET` if your backend runs somewhere else.

To add a shadcn/ui component, run `bunx shadcn@latest add dialog` inside `frontend`.

To change the theme, pick one at [ui.shadcn.com/themes](https://ui.shadcn.com/themes) and paste its variables into `frontend/src/index.css`. Light and dark switching uses [next-themes](https://github.com/pacocoursey/next-themes).

## Before you go live

The user model and the login flow are a starting point. Add rate limiting, email verification and stricter checks on passwords, and limit `cors()` to your own domain.

## Credits

Logos on the start page come from [Devicon](https://devicon.dev) and [Simple Icons](https://simpleicons.org), and belong to their owners.

## License

[MIT](LICENSE)
