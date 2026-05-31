import path from "path";
import fs from "fs/promises";
import { uploadPaths } from "../config/uploads.js";

const getAssetPath = (url) => {
  if (!url || !url.startsWith("/uploads/")) {
    return null;
  }

  const relativePath = url.replace("/uploads/", "");
  const resolvedPath = path.resolve(uploadPaths.root, relativePath);
  const safeRoot = `${path.resolve(uploadPaths.root)}${path.sep}`;

  if (!resolvedPath.startsWith(safeRoot)) {
    return null;
  }

  return resolvedPath;
};

export const removeTrackAssets = async (track) => {
  const paths = [getAssetPath(track?.mp3Url), getAssetPath(track?.coverUrl)].filter(Boolean);

  await Promise.all(paths.map((assetPath) => fs.rm(assetPath, { force: true })));
};
