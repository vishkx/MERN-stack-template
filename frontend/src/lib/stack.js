import bun from "@/assets/stack/bun.svg";
import express from "@/assets/stack/express.svg";
import mongodb from "@/assets/stack/mongodb.svg";
import mongoose from "@/assets/stack/mongoose.svg";
import react from "@/assets/stack/react.svg";
import reactRouter from "@/assets/stack/react-router.svg";
import redux from "@/assets/stack/redux.svg";
import shadcn from "@/assets/stack/shadcn.svg";
import tailwindcss from "@/assets/stack/tailwindcss.svg";
import vite from "@/assets/stack/vite.svg";
import { packageManager } from "../../../package.json";
import { dependencies as backendDependencies } from "../../../backend/package.json";
import { dependencies, devDependencies } from "../../package.json";

const version = (range) => range.replace(/^\D*/, "");

export const icons = { react, redux, express };

// `adapt` lightens logos that would be too dark in the dark theme
export const frontendStack = [
  {
    name: "React",
    role: "User interface",
    version: version(dependencies.react),
    icon: react,
    href: "https://react.dev",
  },
  {
    name: "Vite",
    role: "Dev server and build",
    version: version(devDependencies.vite),
    icon: vite,
    href: "https://vite.dev",
  },
  {
    name: "Redux Toolkit",
    role: "App state and requests",
    version: version(dependencies["@reduxjs/toolkit"]),
    icon: redux,
    adapt: true,
    href: "https://redux-toolkit.js.org",
  },
  {
    name: "React Router",
    role: "Pages and links",
    version: version(dependencies["react-router"]),
    icon: reactRouter,
    adapt: true,
    href: "https://reactrouter.com",
  },
  {
    name: "Tailwind CSS",
    role: "Styling",
    version: version(devDependencies.tailwindcss),
    icon: tailwindcss,
    href: "https://tailwindcss.com",
  },
  {
    name: "shadcn/ui",
    role: "Components you can edit",
    icon: shadcn,
    adapt: true,
    href: "https://ui.shadcn.com",
  },
];

export const backendStack = [
  {
    name: "MongoDB",
    role: "Database",
    icon: mongodb,
    href: "https://www.mongodb.com/docs/",
  },
  {
    name: "Mongoose",
    role: "Data models",
    version: version(backendDependencies.mongoose),
    icon: mongoose,
    adapt: true,
    href: "https://mongoosejs.com",
  },
  {
    name: "Express",
    role: "API routes",
    version: version(backendDependencies.express),
    icon: express,
    adapt: true,
    href: "https://expressjs.com",
  },
  {
    name: "Bun",
    role: "Runs the server and tests",
    version: version(packageManager),
    icon: bun,
    href: "https://bun.com",
  },
];
