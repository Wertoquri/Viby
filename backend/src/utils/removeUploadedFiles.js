import fs from "fs/promises";

export const removeUploadedFiles = async (files) => {
  const uploadedFiles = Object.values(files || {}).flat();

  await Promise.all(
    uploadedFiles.map(async (file) => {
      if (!file?.path) {
        return;
      }

      await fs.rm(file.path, { force: true });
    }),
  );
};
