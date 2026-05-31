import { useState } from "react";
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import QueueMusicRoundedIcon from "@mui/icons-material/QueueMusicRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const AddToPlaylistModal = () => {
  const {
    t,
    playlists,
    playlistTargetTrack,
    closeAddToPlaylist,
    addTrackToPlaylist,
    setPlaylistModalOpen,
    playlistError,
    setPlaylistError
  } = useAppContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAdd = async (playlistId) => {
    setIsSubmitting(true);

    try {
      await addTrackToPlaylist(playlistId);
      closeAddToPlaylist();
    } catch (error) {
      setPlaylistError(t.playlistFailed);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openCreatePlaylist = () => {
    closeAddToPlaylist();
    setPlaylistModalOpen(true);
  };

  return (
    <Dialog open={Boolean(playlistTargetTrack)} onClose={closeAddToPlaylist} fullWidth maxWidth="xs" PaperProps={{ className: "upload-dialog" }}>
      <DialogTitle>{t.addToPlaylist}</DialogTitle>
      <DialogContent className="playlist-picker-content">
        {playlistError && <Alert severity="error">{playlistError}</Alert>}
        {playlistTargetTrack && (
          <Typography variant="body2" className="muted-text">
            {playlistTargetTrack.title}
          </Typography>
        )}
        {playlists.length ? (
          <List className="playlist-picker-list">
            {playlists.map((playlist) => {
              const isAdded = playlist.tracks.some((track) => track.id === playlistTargetTrack?.id);

              return (
                <ListItemButton key={playlist.id} disabled={isSubmitting || isAdded} onClick={() => handleAdd(playlist.id)}>
                  <QueueMusicRoundedIcon />
                  <ListItemText primary={playlist.name} secondary={`${playlist.tracks.length} ${t.trackCount}`} />
                  <Typography variant="caption">{isAdded ? t.added : t.add}</Typography>
                </ListItemButton>
              );
            })}
          </List>
        ) : (
          <Box className="compact-empty">
            <QueueMusicRoundedIcon />
            <Typography variant="body1">{t.emptyPlaylists}</Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button startIcon={<AddRoundedIcon />} onClick={openCreatePlaylist}>
          {t.createPlaylist}
        </Button>
        <Button onClick={closeAddToPlaylist}>{t.cancel}</Button>
      </DialogActions>
    </Dialog>
  );
};
