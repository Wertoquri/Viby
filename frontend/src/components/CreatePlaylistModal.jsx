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
} from "@mui/material";
import { useAppContext } from "../context/AppContext.jsx";

const initialForm = {
  name: "",
  description: "",
};

export const CreatePlaylistModal = () => {
  const {
    t,
    playlistModalOpen,
    setPlaylistModalOpen,
    createPlaylist,
    playlistError,
    setPlaylistError,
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

    setPlaylistModalOpen(false);
    setPlaylistError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      setPlaylistError(t.playlistFailed);
      return;
    }

    setIsSubmitting(true);

    try {
      await createPlaylist(form);
      setForm(initialForm);
      setPlaylistModalOpen(false);
    } catch (error) {
      setPlaylistError(t.playlistFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={playlistModalOpen}
      onClose={closeModal}
      fullWidth
      maxWidth="sm"
      PaperProps={{ className: "upload-dialog" }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle>{t.createPlaylist}</DialogTitle>
        <DialogContent className="upload-content">
          {playlistError && <Alert severity="error">{playlistError}</Alert>}
          <TextField
            fullWidth
            label={t.playlistName}
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
          />
          <TextField
            fullWidth
            multiline
            minRows={3}
            label={t.playlistDescription}
            value={form.description}
            onChange={(event) => updateField("description", event.target.value)}
          />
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
