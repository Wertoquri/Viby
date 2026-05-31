import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import AudioFileRoundedIcon from "@mui/icons-material/AudioFileRounded";
import ImageRoundedIcon from "@mui/icons-material/ImageRounded";
import { useAppContext } from "../context/AppContext.jsx";

const initialForm = {
  title: "",
  author: "",
  genre: "",
  mp3: null,
  cover: null,
};

export const UploadModal = () => {
  const {
    t,
    uploadOpen,
    setUploadOpen,
    uploadTrack,
    uploadError,
    setUploadError,
  } = useAppContext();
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  };

  const closeModal = () => {
    if (isSubmitting) {
      return;
    }

    setUploadOpen(false);
    setUploadError("");
  };

  const resetForm = () => {
    setForm(initialForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !form.title.trim() ||
      !form.author.trim() ||
      !form.genre.trim() ||
      !form.mp3 ||
      !form.cover
    ) {
      setUploadError(t.missingFields);
      return;
    }

    setIsSubmitting(true);

    try {
      await uploadTrack(form);
      resetForm();
      setUploadOpen(false);
    } catch (error) {
      setUploadError(t.uploadFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={uploadOpen}
      onClose={closeModal}
      fullWidth
      maxWidth="sm"
      PaperProps={{ className: "upload-dialog" }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{t.uploadTrack}</DialogTitle>
        <DialogContent className="upload-content">
          {uploadError && <Alert severity="error">{uploadError}</Alert>}
          <TextField
            fullWidth
            label={t.title}
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
          />
          <TextField
            fullWidth
            label={t.author}
            value={form.author}
            onChange={(event) => updateField("author", event.target.value)}
          />
          <TextField
            fullWidth
            label={t.genre}
            value={form.genre}
            onChange={(event) => updateField("genre", event.target.value)}
          />
          <Box className="file-picker-row">
            <Button
              component="label"
              variant="outlined"
              startIcon={<AudioFileRoundedIcon />}
            >
              {t.mp3File}
              <input
                hidden
                type="file"
                accept="audio/mpeg,audio/mp3,.mp3"
                onChange={(event) =>
                  updateField("mp3", event.target.files?.[0] || null)
                }
              />
            </Button>
            <Typography variant="body2">
              {form.mp3?.name || t.chooseFile}
            </Typography>
          </Box>
          <Box className="file-picker-row">
            <Button
              component="label"
              variant="outlined"
              startIcon={<ImageRoundedIcon />}
            >
              {t.coverImage}
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={(event) =>
                  updateField("cover", event.target.files?.[0] || null)
                }
              />
            </Button>
            <Typography variant="body2">
              {form.cover?.name || t.chooseFile}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeModal}>{t.cancel}</Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isSubmitting ? t.uploading : t.save}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};
