import { Box, Button, IconButton, Slider, Tooltip, Typography } from "@mui/material";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import SkipNextRoundedIcon from "@mui/icons-material/SkipNextRounded";
import SkipPreviousRoundedIcon from "@mui/icons-material/SkipPreviousRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import PlaylistAddRoundedIcon from "@mui/icons-material/PlaylistAddRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import KeyboardArrowRightRoundedIcon from "@mui/icons-material/KeyboardArrowRightRounded";
import KeyboardArrowLeftRoundedIcon from "@mui/icons-material/KeyboardArrowLeftRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { useAudioPlayer } from "../hooks/useAudioPlayer.js";
import { useAppContext } from "../context/AppContext.jsx";

const formatTime = (value) => {
  if (!Number.isFinite(value)) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
};

export const PlayerPanel = () => {
  const {
    currentTrack,
    playbackRequest,
    playerVisible,
    setPlayerVisible,
    t,
    palette,
    autoPickEnabled,
    toggleFavorite,
    openAddToPlaylist,
    requestDeleteTrack,
    toggleAutoPick,
    playPreviousTrack,
    playNextTrack
  } = useAppContext();
  const { isPlaying, duration, currentTime, volume, setVolume, togglePlayback, seek } = useAudioPlayer(currentTrack, playbackRequest, playNextTrack);

  return (
    <>
      {currentTrack && !playerVisible && (
        <Tooltip title={t.showPlayer}>
          <IconButton
            className="player-reveal-button"
            onClick={() => setPlayerVisible(true)}
            aria-label={t.showPlayer}
            sx={{
              position: "fixed",
              zIndex: 21,
              right: { xs: 18, md: 0 },
              left: "auto",
              top: { xs: "auto", md: "50%" },
              bottom: { xs: "calc(88px + env(safe-area-inset-bottom))", md: "auto" },
              width: { xs: 54, md: 46 },
              height: { xs: 54, md: 64 },
              borderRadius: { xs: "50%", md: "8px 0 0 8px" },
              transform: { xs: "none", md: "translateY(-50%)" }
            }}
          >
            <KeyboardArrowLeftRoundedIcon className="player-reveal-desktop-icon" />
            <GraphicEqRoundedIcon className="player-reveal-mobile-icon" />
          </IconButton>
        </Tooltip>
      )}
      <Box
        className={`player-panel ${currentTrack && playerVisible ? "player-panel-open" : ""}`}
        sx={{
          background: `linear-gradient(180deg, ${palette.secondary}, rgba(12, 16, 21, 0.96))`
        }}
      >
        {currentTrack && (
          <>
            <Box className="player-top-row">
              <Typography variant="overline" className="section-kicker">
                {t.nowPlaying}
              </Typography>
              <Tooltip title={t.hidePlayer}>
                <IconButton className="soft-button" onClick={() => setPlayerVisible(false)} aria-label={t.hidePlayer}>
                  <KeyboardArrowRightRoundedIcon />
                </IconButton>
              </Tooltip>
            </Box>
            <img src={currentTrack.coverUrl} alt={currentTrack.title} className="player-cover" />
            <Box className="player-track-copy">
              <Typography variant="h5">{currentTrack.title}</Typography>
              <Typography variant="body1">{currentTrack.author}</Typography>
            </Box>
            <Box className="player-secondary-actions">
              <IconButton className={currentTrack.isFavorite ? "soft-button soft-button-active" : "soft-button"} onClick={() => toggleFavorite(currentTrack)} aria-label={t.favorites}>
                {currentTrack.isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
              </IconButton>
              <IconButton className="soft-button" onClick={() => openAddToPlaylist(currentTrack)} aria-label={t.addToPlaylist}>
                <PlaylistAddRoundedIcon />
              </IconButton>
              <IconButton className="soft-button danger-button" onClick={() => requestDeleteTrack(currentTrack)} aria-label={t.deleteTrack}>
                <DeleteRoundedIcon />
              </IconButton>
            </Box>
            <Button
              className={autoPickEnabled ? "smart-pick-button smart-pick-button-active" : "smart-pick-button"}
              startIcon={<AutoAwesomeRoundedIcon />}
              onClick={toggleAutoPick}
              aria-label={autoPickEnabled ? t.autoPickEnabled : t.autoPick}
            >
              {autoPickEnabled ? t.autoPickEnabled : t.autoPick}
            </Button>
            <Box className="progress-block">
              <Slider
                value={Math.min(currentTime, duration || 0)}
                min={0}
                max={duration || 1}
                onChange={(_, value) => seek(value)}
                aria-label={currentTrack.title}
              />
              <Box className="time-row">
                <Typography variant="caption">{formatTime(currentTime)}</Typography>
                <Typography variant="caption">{formatTime(duration)}</Typography>
              </Box>
            </Box>
            <Box className="player-controls">
              <Tooltip title={t.previousTrack}>
                <IconButton className="skip-button" onClick={playPreviousTrack} aria-label={t.previousTrack}>
                  <SkipPreviousRoundedIcon />
                </IconButton>
              </Tooltip>
              <IconButton className="play-button" onClick={togglePlayback} aria-label={isPlaying ? "Pause" : "Play"}>
                {isPlaying ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
              </IconButton>
              <Tooltip title={t.nextTrack}>
                <IconButton className="skip-button" onClick={playNextTrack} aria-label={t.nextTrack}>
                  <SkipNextRoundedIcon />
                </IconButton>
              </Tooltip>
            </Box>
            <Box className="volume-row">
              <VolumeUpRoundedIcon />
              <Slider value={volume} min={0} max={1} step={0.01} onChange={(_, value) => setVolume(value)} aria-label={t.volume} />
            </Box>
          </>
        )}
      </Box>
    </>
  );
};
