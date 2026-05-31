import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);
const backendRoot = path.resolve(currentDirectory, "../..");

export const uploadPaths = {
  root: path.join(backendRoot, "uploads"),
  audio: path.join(backendRoot, "uploads", "audio"),
  covers: path.join(backendRoot, "uploads", "covers")
};

Object.values(uploadPaths).forEach((directory) => {
  if (!fs.existsSync(directory)) {
    fs.mkdirSync(directory, { recursive: true });
  }
});
