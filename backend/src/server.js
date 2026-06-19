import { app } from "./app.js";
import { env } from "./config/env.js";
import { seedDemoLibrary } from "./services/demoSeedService.js";

seedDemoLibrary();

app.listen(env.port, () => {
  console.log(`Viby API is running on port ${env.port}`);
});
