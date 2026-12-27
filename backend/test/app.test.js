import { afterAll, beforeAll, expect, test } from "bun:test";

import app from "../app.js";
import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import User from "../models/userModel.js";

let server, url;

beforeAll(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  url = `http://localhost:${server.address().port}`;
});
afterAll(() => server.close());

const post = (path, body) =>
  fetch(url + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

test("lists the demo items", async () => {
  const res = await fetch(`${url}/api/v1/users/list`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual(["M", "E", "R", "N"]);
});

test("rejects a sign-up with missing fields", async () => {
  const res = await post("/api/v1/auth/register", { name: "Ada" });
  expect(res.status).toBe(400);
  expect((await res.json()).message).toContain("email");
});

test("rejects a login that isn't plain text", async () => {
  const res = await post("/api/v1/auth/login", {
    email: { $ne: null },
    password: "x",
  });
  expect(res.status).toBe(401);
});

test("protects admin routes", async () => {
  const res = await post("/api/v1/auth/test", {});
  expect(res.status).toBe(401);
});

test("hashes and checks passwords", async () => {
  const hash = await hashPassword("secret");
  expect(hash).not.toBe("secret");
  expect(await comparePassword("secret", hash)).toBe(true);
  expect(await comparePassword("wrong", hash)).toBe(false);
});

test("never sends the password hash to the client", () => {
  const user = new User({ name: "Ada", password: "hash" });
  expect(user.toJSON()).not.toHaveProperty("password");
});
