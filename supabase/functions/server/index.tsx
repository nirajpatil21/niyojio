import { Hono } from "npm:hono";
const app = new Hono();

// Liveness only. Marketplace data is not exposed by this Edge Function.
app.get("/make-server-4a3e301f/health", (c) => {
  c.header("Cache-Control", "no-store");
  c.header("X-Content-Type-Options", "nosniff");
  return c.json({ status: "ok" });
});

Deno.serve(app.fetch);
