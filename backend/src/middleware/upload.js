import path from "path";
import multer from "multer";
import { uploadPaths } from "../config/uploads.js";

const supportedAudioTypes = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/x-mpeg",
  "audio/mp4",
]);
const supportedImageTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const buildFileName = (file) => {
  const extension = path.extname(file.originalname).toLowerCase();
  const safeBaseName = path
    .basename(file.originalname, extension)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const uniqueValue = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  return `${safeBaseName || "upload"}-${uniqueValue}${extension}`;
};

const storage = multer.diskStorage({
  destination: (request, file, callback) => {
    if (file.fieldname === "mp3") {
      callback(null, uploadPaths.audio);
      return;
    }

    callback(null, uploadPaths.covers);
  },
  filename: (request, file, callback) => {
    callback(null, buildFileName(file));
  },
});

const fileFilter = (request, file, callback) => {
  if (file.fieldname === "mp3" && supportedAudioTypes.has(file.mimetype)) {
    callback(null, true);
    return;
  }

  if (file.fieldname === "cover" && supportedImageTypes.has(file.mimetype)) {
    callback(null, true);
    return;
  }

  callback(new Error("Unsupported file type"));
};

export const uploadTrackFiles = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 25 * 1024 * 1024,
  },
}).fields([
  { name: "mp3", maxCount: 1 },
  { name: "cover", maxCount: 1 },
]);
