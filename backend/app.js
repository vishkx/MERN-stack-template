import path from "node:path";
import cors from "cors";
import express from "express";
import morgan from "morgan";

import router from "./router.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

app.use("/api/v1", cors(), router);

if (process.env.NODE_ENV === "production") {
  // Serve the built frontend from the same server
  const dist = path.resolve(import.meta.dirname, "../frontend/dist");
  app.use(express.static(dist));
  app.get("/{*path}", (req, res) => res.sendFile("index.html", { root: dist }));
} else {
  app.get("/", (req, res) => res.send("API is running"));
}

export default app;
