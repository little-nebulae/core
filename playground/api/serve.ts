import { serve } from "@hono/node-server";
import { api } from "@playground/api";
import { API_URL } from "@playground/shared/constants";

const server = serve(
  {
    fetch: api.fetch,
    hostname: API_URL.hostname,
    port: Number(API_URL.port),
  },
  () => {
    console.log(`Listening on ${API_URL.href}...`);
  },
);

// graceful shutdown
process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
process.on("SIGTERM", () => {
  server.close((err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    process.exit(0);
  });
});
