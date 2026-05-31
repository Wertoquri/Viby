import { useState } from "react";
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import QueueMusicRoundedIcon from "@mui/icons-material/QueueMusicRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const DeletePlaylistDialog = () => {
  const { t, deleteTargetPlaylist, deletePlaylistError, setDeletePlaylistError, closeDeletePlaylist, deletePlaylist } = useAppContext();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deletePlaylist();
    } catch (error) {
      setDeletePlaylistError(t.deletePlaylistFailed);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={Boolean(deleteTargetPlaylist)} onClose={closeDeletePlaylist} fullWidth maxWidth="xs" PaperProps={{ className: "upload-dialog" }}>
      <DialogTitle>{t.deletePlaylistTitle}</DialogTitle>
      <DialogContent className="upload-content">
        {deletePlaylistError && <Alert severity="error">{deletePlaylistError}</Alert>}
        <Box className="delete-track-preview">
          <Box className="delete-playlist-icon">
            <QueueMusicRoundedIcon />
          </Box>
          <Box>
            <Typography variant="subtitle1">{deleteTargetPlaylist?.name}</Typography>
            <Typography variant="body2">{deleteTargetPlaylist?.tracks.length || 0} {t.trackCount}</Typography>
          </Box>
        </Box>
        <Typography variant="body2" className="muted-text">
          {t.deletePlaylistConfirm}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={closeDeletePlaylist}>{t.cancel}</Button>
        <Button color="error" variant="contained" startIcon={<DeleteRoundedIcon />} disabled={isDeleting} onClick={handleDelete}>
          {t.deletePlaylist}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
