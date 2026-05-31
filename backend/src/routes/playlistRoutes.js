import { Router } from "express";
import {
  addTrackToPlaylistController,
  createPlaylistController,
  deletePlaylistController,
  getPlaylistsController,
  removeTrackFromPlaylistController,
} from "../controllers/playlistController.js";

export const playlistRouter = Router();

playlistRouter.get("/", getPlaylistsController);
playlistRouter.post("/", createPlaylistController);
playlistRouter.post("/:id/tracks", addTrackToPlaylistController);
playlistRouter.delete(
  "/:id/tracks/:trackId",
  removeTrackFromPlaylistController,
);
playlistRouter.delete("/:id", deletePlaylistController);
