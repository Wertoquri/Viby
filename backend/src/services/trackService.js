import { db } from "../config/database.js";
import { removeTrackAssets } from "../utils/removeTrackAssets.js";

const mapTrack = (track) => {
  if (!track) {
    return null;
  }

  return {
    ...track,
    isFavorite: Boolean(track.isFavorite),
  };
};

const getTrackById = (id) => {
  return mapTrack(db.prepare("SELECT * FROM tracks WHERE id = ?").get(id));
};

export const createTrack = async ({ title, author, genre, mp3Url, coverUrl }) => {
  const now = new Date().toISOString();
  const result = db
    .prepare("INSERT INTO tracks (title, author, genre, mp3Url, coverUrl, isFavorite, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, 0, ?, ?)")
    .run(title, author, genre, mp3Url, coverUrl, now, now);

  return getTrackById(Number(result.lastInsertRowid));
};

export const getTracks = async () => {
  return db.prepare("SELECT * FROM tracks ORDER BY createdAt DESC").all().map(mapTrack);
};

export const toggleTrackFavorite = async (id) => {
  const track = getTrackById(id);

  if (!track) {
    const error = new Error("Track not found");
    error.statusCode = 404;
    throw error;
  }

  db.prepare("UPDATE tracks SET isFavorite = ?, updatedAt = ? WHERE id = ?").run(track.isFavorite ? 0 : 1, new Date().toISOString(), id);

  return getTrackById(id);
};

export const deleteTrack = async (id) => {
  const track = getTrackById(id);

  if (!track) {
    const error = new Error("Track not found");
    error.statusCode = 404;
    throw error;
  }

  db.prepare("DELETE FROM tracks WHERE id = ?").run(id);
  await removeTrackAssets(track);

  return track;
};
