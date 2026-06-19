import fs from "fs";
import path from "path";
import { db } from "../config/database.js";
import { env } from "../config/env.js";
import { uploadPaths } from "../config/uploads.js";

function createTone(filePath) {
  const sampleRate = 22050;
  const seconds = 2;
  const dataSize = sampleRate * seconds * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write("RIFF", 0); buffer.writeUInt32LE(36 + dataSize, 4); buffer.write("WAVEfmt ", 8);
  buffer.writeUInt32LE(16, 16); buffer.writeUInt16LE(1, 20); buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24); buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32); buffer.writeUInt16LE(16, 34); buffer.write("data", 36); buffer.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < sampleRate * seconds; i += 1) buffer.writeInt16LE(Math.sin(2 * Math.PI * 220 * i / sampleRate) * 5000, 44 + i * 2);
  fs.writeFileSync(filePath, buffer);
}

export function seedDemoLibrary() {
  if (!env.demoSeed || db.prepare("SELECT COUNT(*) AS count FROM tracks").get().count) return;
  const audioPath = path.join(uploadPaths.audio, "demo-tone.wav");
  const coverPath = path.join(uploadPaths.covers, "demo-cover.svg");
  if (!fs.existsSync(audioPath)) createTone(audioPath);
  fs.writeFileSync(coverPath, `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><defs><linearGradient id="g"><stop stop-color="#7c3aed"/><stop offset="1" stop-color="#06b6d4"/></linearGradient></defs><rect width="600" height="600" rx="80" fill="url(#g)"/><circle cx="300" cy="300" r="150" fill="#111827" opacity=".85"/><circle cx="300" cy="300" r="38" fill="#fff"/><text x="300" y="530" text-anchor="middle" fill="white" font-family="sans-serif" font-size="42">VIBY DEMO</text></svg>`);
  const now = new Date().toISOString();
  db.prepare("INSERT INTO tracks (title,author,genre,mp3Url,coverUrl,isFavorite,createdAt,updatedAt) VALUES (?,?,?,?,?,1,?,?)")
    .run("Generated Demo Tone", "Viby", "Electronic", "/uploads/audio/demo-tone.wav", "/uploads/covers/demo-cover.svg", now, now);
  const playlist = db.prepare("INSERT INTO playlists (name,description,coverUrl,createdAt,updatedAt) VALUES (?,?,?,?,?)")
    .run("Client Demo", "A license-safe generated sample", "/uploads/covers/demo-cover.svg", now, now);
  const track = db.prepare("SELECT id FROM tracks LIMIT 1").get();
  db.prepare("INSERT INTO playlist_tracks (playlistId,trackId,position,createdAt,updatedAt) VALUES (?,?,?,?,?)")
    .run(Number(playlist.lastInsertRowid), track.id, 0, now, now);
}
