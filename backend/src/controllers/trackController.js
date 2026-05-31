import {
  createTrack,
  deleteTrack,
  getTracks,
  toggleTrackFavorite,
} from "../services/trackService.js";
import { removeUploadedFiles } from "../utils/removeUploadedFiles.js";

const normalizeValue = (value) => String(value || "").trim();

export const createTrackController = async (request, response, next) => {
  try {
    const title = normalizeValue(request.body.title);
    const author = normalizeValue(request.body.author);
    const genre = normalizeValue(request.body.genre);
    const mp3File = request.files?.mp3?.[0];
    const coverFile = request.files?.cover?.[0];

    if (!title || !author || !genre || !mp3File || !coverFile) {
      const error = new Error(
        "Title, author, genre, mp3, and cover are required",
      );
      error.statusCode = 400;
      throw error;
    }

    const track = await createTrack({
      title,
      author,
      genre,
      mp3Url: `/uploads/audio/${mp3File.filename}`,
      coverUrl: `/uploads/covers/${coverFile.filename}`,
    });

    response.status(201).json(track);
  } catch (error) {
    await removeUploadedFiles(request.files);
    next(error);
  }
};

export const getTracksController = async (request, response, next) => {
  try {
    const tracks = await getTracks();
    response.json(tracks);
  } catch (error) {
    next(error);
  }
};

export const toggleTrackFavoriteController = async (
  request,
  response,
  next,
) => {
  try {
    const track = await toggleTrackFavorite(Number(request.params.id));
    response.json(track);
  } catch (error) {
    next(error);
  }
};

export const deleteTrackController = async (request, response, next) => {
  try {
    const track = await deleteTrack(Number(request.params.id));
    response.json(track);
  } catch (error) {
    next(error);
  }
};
