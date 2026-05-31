import { db } from "../config/database.js";

const mapTrack = (track) => {
  if (!track) {
    return null;
  }

  return {
    ...track,
    isFavorite: Boolean(track.isFavorite),
  };
};

const getPlaylistTracks = (playlistId) => {
  return db
    .prepare(
      `SELECT tracks.*
       FROM playlist_tracks
       JOIN tracks ON tracks.id = playlist_tracks.trackId
       WHERE playlist_tracks.playlistId = ?
       ORDER BY playlist_tracks.position ASC, playlist_tracks.createdAt ASC`,
    )
    .all(playlistId)
    .map(mapTrack);
};

const mapPlaylist = (playlist) => {
  if (!playlist) {
    return null;
  }

  return {
    ...playlist,
    tracks: getPlaylistTracks(playlist.id),
  };
};

const getPlaylistById = (id) => {
  return mapPlaylist(db.prepare("SELECT * FROM playlists WHERE id = ?").get(id));
};

export const getPlaylists = async () => {
  return db.prepare("SELECT * FROM playlists ORDER BY updatedAt DESC").all().map(mapPlaylist);
};

export const createPlaylist = async ({ name, description }) => {
  const now = new Date().toISOString();
  const result = db
    .prepare("INSERT INTO playlists (name, description, coverUrl, createdAt, updatedAt) VALUES (?, ?, NULL, ?, ?)")
    .run(name, description || null, now, now);

  return getPlaylistById(Number(result.lastInsertRowid));
};

export const deletePlaylist = async (id) => {
  const playlist = getPlaylistById(id);

  if (!playlist) {
    const error = new Error("Playlist not found");
    error.statusCode = 404;
    throw error;
  }

  db.prepare("DELETE FROM playlists WHERE id = ?").run(id);

  return playlist;
};

export const addTrackToPlaylist = async ({ playlistId, trackId }) => {
  const playlist = getPlaylistById(playlistId);

  if (!playlist) {
    const error = new Error("Playlist not found");
    error.statusCode = 404;
    throw error;
  }

  const track = db.prepare("SELECT * FROM tracks WHERE id = ?").get(trackId);

  if (!track) {
    const error = new Error("Track not found");
    error.statusCode = 404;
    throw error;
  }

  const now = new Date().toISOString();
  const currentCount = db.prepare("SELECT COUNT(*) AS count FROM playlist_tracks WHERE playlistId = ?").get(playlistId).count;

  db.prepare("INSERT OR IGNORE INTO playlist_tracks (playlistId, trackId, position, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)").run(
    playlistId,
    trackId,
    currentCount,
    now,
    now,
  );
  db.prepare("UPDATE playlists SET updatedAt = ? WHERE id = ?").run(now, playlistId);

  return getPlaylistById(playlistId);
};

export const removeTrackFromPlaylist = async ({ playlistId, trackId }) => {
  db.prepare("DELETE FROM playlist_tracks WHERE playlistId = ? AND trackId = ?").run(playlistId, trackId);
  db.prepare("UPDATE playlists SET updatedAt = ? WHERE id = ?").run(new Date().toISOString(), playlistId);

  return getPlaylistById(playlistId);
};
