import { Router } from "express";
import {
  createTrackController,
  deleteTrackController,
  getTracksController,
  toggleTrackFavoriteController,
} from "../controllers/trackController.js";
import { uploadTrackFiles } from "../middleware/upload.js";

export const trackRouter = Router();

trackRouter.get("/", getTracksController);
trackRouter.post("/", uploadTrackFiles, createTrackController);
trackRouter.patch("/:id/favorite", toggleTrackFavoriteController);
trackRouter.delete("/:id", deleteTrackController);
