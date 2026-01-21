import { app } from "./app";
import { env } from "./config/env";
import { connectDB } from "./database";
import { connectRedis } from "./redis";

(async () => {
  await connectDB();
  await connectRedis();

  app.listen(env.port, () =>
    console.log(`Auth service running on port ${env.port}`)
  );
})();
