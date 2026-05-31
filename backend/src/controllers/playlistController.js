import {
  addTrackToPlaylist,
  createPlaylist,
  deletePlaylist,
  getPlaylists,
  removeTrackFromPlaylist,
} from "../services/playlistService.js";

const normalizeValue = (value) => String(value || "").trim();

export const getPlaylistsController = async (request, response, next) => {
  try {
    const playlists = await getPlaylists();
    response.json(playlists);
  } catch (error) {
    next(error);
  }
};

export const createPlaylistController = async (request, response, next) => {
  try {
    const name = normalizeValue(request.body.name);
    const description = normalizeValue(request.body.description);

    if (!name) {
      const error = new Error("Playlist name is required");
      error.statusCode = 400;
      throw error;
    }

    const playlist = await createPlaylist({ name, description });
    response.status(201).json(playlist);
  } catch (error) {
    next(error);
  }
};

export const addTrackToPlaylistController = async (request, response, next) => {
  try {
    const playlist = await addTrackToPlaylist({
      playlistId: Number(request.params.id),
      trackId: Number(request.body.trackId),
    });

    response.json(playlist);
  } catch (error) {
    next(error);
  }
};

export const deletePlaylistController = async (request, response, next) => {
  try {
    const playlist = await deletePlaylist(Number(request.params.id));
    response.json(playlist);
  } catch (error) {
    next(error);
  }
};

export const removeTrackFromPlaylistController = async (
  request,
  response,
  next,
) => {
  try {
    const playlist = await removeTrackFromPlaylist({
      playlistId: Number(request.params.id),
      trackId: Number(request.params.trackId),
    });

    response.json(playlist);
  } catch (error) {
    next(error);
  }
};
