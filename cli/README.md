# MERN stack template

Create a full-stack app with MongoDB, Express 5, React 19, Tailwind CSS 4 and shadcn/ui, with login built in and running on Bun.

![The start page](https://raw.githubusercontent.com/vishkx/MERN-stack-template/main/.github/assets/start-page-light.png)

## Get started

You need [Bun](https://bun.com/docs/installation) 1.4 or newer, [MongoDB](https://www.mongodb.com/docs/manual/installation/) 4.4 or newer, and Git.

```bash
bun create mern-stack-template my-app
cd my-app
bun install
cp backend/.env.example backend/.env
bun run dev
```

Before the last command, set `MONGO_URL` and `JWT_SECRET` in `backend/.env`. The app opens at http://localhost:5173 and the API runs at http://localhost:3000.

If you use npm, run `npm create mern-stack-template my-app` instead. To use the current folder, put `.` in place of `my-app`. The folder must be empty.

## What's included

Express 5, Mongoose 9, sign-up and login with JSON Web Tokens, React 19, React Router 8, Vite 8, Redux Toolkit, Tailwind CSS 4, and shadcn/ui with light and dark themes.

See the [full guide on GitHub](https://github.com/vishkx/MERN-stack-template#readme).

## License

[MIT](https://github.com/vishkx/MERN-stack-template/blob/main/LICENSE)
