import { useState } from "react";
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from "@mui/material";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const DeleteTrackDialog = () => {
  const { t, deleteTargetTrack, deleteError, setDeleteError, closeDeleteTrack, deleteTrack } = useAppContext();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deleteTrack();
    } catch (error) {
      setDeleteError(t.deleteFailed);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={Boolean(deleteTargetTrack)} onClose={closeDeleteTrack} fullWidth maxWidth="xs" PaperProps={{ className: "upload-dialog" }}>
      <DialogTitle>{t.deleteTrackTitle}</DialogTitle>
      <DialogContent className="upload-content">
        {deleteError && <Alert severity="error">{deleteError}</Alert>}
        <Box className="delete-track-preview">
          {deleteTargetTrack?.coverUrl && <img src={deleteTargetTrack.coverUrl} alt={deleteTargetTrack.title} />}
          <Box>
            <Typography variant="subtitle1">{deleteTargetTrack?.title}</Typography>
            <Typography variant="body2">{deleteTargetTrack?.author}</Typography>
          </Box>
        </Box>
        <Typography variant="body2" className="muted-text">
          {t.deleteTrackConfirm}
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={closeDeleteTrack}>{t.cancel}</Button>
        <Button color="error" variant="contained" startIcon={<DeleteRoundedIcon />} disabled={isDeleting} onClick={handleDelete}>
          {t.deleteTrack}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
