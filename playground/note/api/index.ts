import { Hono } from "hono";

export const api = new Hono().get("/", (c) => c.text("Hello Node.js!"));
