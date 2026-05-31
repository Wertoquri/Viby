import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const TrackCard = ({ track }) => {
  const { t, selectTrack, currentTrack, toggleFavorite, openAddToPlaylist, requestDeleteTrack } =
    useAppContext();
  const isActive = currentTrack?.id === track.id;

  const handleFavorite = (event) => {
    event.stopPropagation();
    toggleFavorite(track);
  };

  const handlePlaylist = (event) => {
    event.stopPropagation();
    openAddToPlaylist(track);
  };

  const handleDelete = (event) => {
    event.stopPropagation();
    requestDeleteTrack(track);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      selectTrack(track);
    }
  };

  return (
    <Box
      className={`track-card ${isActive ? "track-card-active" : ""}`}
      onClick={() => selectTrack(track)}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <Box className="track-cover-wrap">
        <img src={track.coverUrl} alt={track.title} className="track-cover" />
        <Box className="track-play-badge">
          <PlayArrowRoundedIcon />
        </Box>
        <Box className="track-action-stack">
          <Tooltip title={t.favorites}>
            <IconButton
              className={`track-icon-button ${track.isFavorite ? "track-icon-button-active" : ""}`}
              onClick={handleFavorite}
              aria-label={t.favorites}
            >
              {track.isFavorite ? (
                <FavoriteRoundedIcon />
              ) : (
                <FavoriteBorderRoundedIcon />
              )}
            </IconButton>
          </Tooltip>
          <Tooltip title={t.addToPlaylist}>
            <IconButton
              className="track-icon-button"
              onClick={handlePlaylist}
              aria-label={t.addToPlaylist}
            >
              <PlaylistAddRoundedIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title={t.deleteTrack}>
            <IconButton
              className="track-icon-button danger-button"
              onClick={handleDelete}
              aria-label={t.deleteTrack}
            >
              <DeleteRoundedIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      <Box className="track-copy">
        <Typography variant="subtitle1" title={track.title}>
          {track.title}
        </Typography>
        <Typography variant="body2" title={track.author}>
          {track.author}
        </Typography>
        <Typography variant="caption">{track.genre}</Typography>
      </Box>
    </Box>
  );
};
