import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { uploadPaths } from "./config/uploads.js";
import { trackRouter } from "./routes/trackRoutes.js";
import { playlistRouter } from "./routes/playlistRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

export const app = express();

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

app.use(express.json());
app.use("/uploads", express.static(uploadPaths.root));
app.get("/api/health", (_request, response) => response.json({ ok: true }));
app.use("/api/tracks", trackRouter);
app.use("/api/playlists", playlistRouter);
app.use(notFoundHandler);
app.use(errorHandler);
