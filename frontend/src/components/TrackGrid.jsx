import { Box, Button, IconButton, Skeleton, Tooltip, Typography } from "@mui/material";
import MusicNoteRoundedIcon from "@mui/icons-material/MusicNoteRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import QueueMusicRoundedIcon from "@mui/icons-material/QueueMusicRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import { TrackCard } from "./TrackCard.jsx";
import { useAppContext } from "../context/AppContext.jsx";

const StatTile = ({ label, value }) => (
  <Box className="stat-tile">
    <Typography variant="h4">{value}</Typography>
    <Typography variant="caption">{label}</Typography>
  </Box>
);

const PlaylistCard = ({ playlist, onClick, onDelete, deleteLabel }) => {
  const coverTracks = playlist.tracks.slice(0, 4);
  const handleDelete = (event) => {
    event.stopPropagation();
    onDelete();
  };

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      onClick();
    }
  };

  return (
    <Box
      className="playlist-card"
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <Box className="playlist-cover-grid">
        {coverTracks.length ? (
          coverTracks.map((track) => (
            <img key={track.id} src={track.coverUrl} alt={track.title} />
          ))
        ) : (
          <QueueMusicRoundedIcon />
        )}
      </Box>
      <Typography variant="subtitle1">{playlist.name}</Typography>
      <Typography variant="body2">{playlist.description}</Typography>
      <Tooltip title={deleteLabel}>
        <IconButton className="playlist-delete-button danger-button" onClick={handleDelete} aria-label={deleteLabel}>
          <DeleteRoundedIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

const EmptyState = ({
  icon,
  title,
  hint,
  primaryLabel,
  secondaryLabel,
  onPrimary,
  onSecondary,
}) => (
  <Box className="empty-state rich-empty-state">
    {icon}
    <Typography variant="h5">{title}</Typography>
    <Typography variant="body2">{hint}</Typography>
    <Box className="empty-action-row">
      <Button
        variant="contained"
        startIcon={<AddRoundedIcon />}
        onClick={onPrimary}
      >
        {primaryLabel}
      </Button>
      <Button variant="outlined" onClick={onSecondary}>
        {secondaryLabel}
      </Button>
    </Box>
  </Box>
);

export const TrackGrid = () => {
  const {
    t,
    tracks,
    playlists,
    favoriteTracks,
    visibleTracks,
    isLoading,
    activeView,
    selectedPlaylistId,
    setSelectedPlaylistId,
    setUploadOpen,
    setPlaylistModalOpen,
    requestDeletePlaylist,
  } = useAppContext();

  if (isLoading) {
    return (
      <Box className="content-section">
        <Typography variant="overline" className="section-kicker">
          {t.loading}
        </Typography>
        <Box className="track-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <Box className="track-card skeleton-card" key={index}>
              <Skeleton variant="rectangular" className="cover-skeleton" />
              <Skeleton width="76%" />
              <Skeleton width="48%" />
            </Box>
          ))}
        </Box>
      </Box>
    );
  }

  if (activeView === "playlists") {
    const selectedPlaylist = playlists.find(
      (playlist) => playlist.id === selectedPlaylistId,
    );

    if (selectedPlaylist) {
      return (
        <Box className="content-section animated-section">
          <Box className="section-header-row">
            <Box>
              <Typography variant="overline" className="section-kicker">
                {t.playlists}
              </Typography>
              <Typography variant="h5" className="view-title">
                {selectedPlaylist.name}
              </Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<ArrowBackRoundedIcon />}
              onClick={() => setSelectedPlaylistId(null)}
            >
              {t.playlists}
            </Button>
          </Box>
          {selectedPlaylist.tracks.length ? (
            <Box className="track-grid">
              {selectedPlaylist.tracks.map((track) => (
                <TrackCard key={track.id} track={track} />
              ))}
            </Box>
          ) : (
            <EmptyState
              icon={<QueueMusicRoundedIcon />}
              title={t.noTracks}
              hint={t.emptyPlaylistsHint}
              primaryLabel={t.openUpload}
              secondaryLabel={t.createPlaylist}
              onPrimary={() => setUploadOpen(true)}
              onSecondary={() => setPlaylistModalOpen(true)}
            />
          )}
        </Box>
      );
    }

    return (
      <Box className="content-section animated-section">
        <Box className="section-header-row">
          <Typography variant="overline" className="section-kicker">
            {t.playlists}
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => setPlaylistModalOpen(true)}
          >
            {t.createPlaylist}
          </Button>
        </Box>
        {playlists.length ? (
          <Box className="playlist-grid">
            {playlists.map((playlist) => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                onClick={() => setSelectedPlaylistId(playlist.id)}
                onDelete={() => requestDeletePlaylist(playlist)}
                deleteLabel={t.deletePlaylist}
              />
            ))}
          </Box>
        ) : (
          <EmptyState
            icon={<QueueMusicRoundedIcon />}
            title={t.emptyPlaylists}
            hint={t.emptyPlaylistsHint}
            primaryLabel={t.createPlaylist}
            secondaryLabel={t.openUpload}
            onPrimary={() => setPlaylistModalOpen(true)}
            onSecondary={() => setUploadOpen(true)}
          />
        )}
      </Box>
    );
  }

  const sectionTitle =
    activeView === "favorites" ? t.favorites : t.recommendations;
  const emptyTitle = activeView === "favorites" ? t.emptyFavorites : t.noTracks;
  const emptyHint =
    activeView === "favorites" ? t.emptyFavoritesHint : t.noTracksHint;
  const emptyIcon =
    activeView === "favorites" ? (
      <FavoriteRoundedIcon />
    ) : (
      <MusicNoteRoundedIcon />
    );

  return (
    <Box className="content-section animated-section">
      <Box className="library-dashboard">
        <StatTile label={t.trackCount} value={tracks.length} />
        <StatTile label={t.favoriteCount} value={favoriteTracks.length} />
        <StatTile label={t.playlistCount} value={playlists.length} />
      </Box>
      <Box className="action-band">
        <Box>
          <Typography variant="overline" className="section-kicker">
            {t.quickActions}
          </Typography>
          <Typography variant="h5">{t.library}</Typography>
        </Box>
        <Box className="quick-action-buttons">
          <Button
            variant="contained"
            startIcon={<AddRoundedIcon />}
            onClick={() => setUploadOpen(true)}
          >
            {t.addFirstTrack}
          </Button>
          <Button
            variant="outlined"
            startIcon={<QueueMusicRoundedIcon />}
            onClick={() => setPlaylistModalOpen(true)}
          >
            {t.startPlaylist}
          </Button>
        </Box>
      </Box>
      <Typography
        variant="overline"
        className="section-kicker track-section-title"
      >
        {sectionTitle}
      </Typography>
      {visibleTracks.length ? (
        <Box className="track-grid">
          {visibleTracks.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </Box>
      ) : (
        <EmptyState
          icon={emptyIcon}
          title={emptyTitle}
          hint={emptyHint}
          primaryLabel={t.openUpload}
          secondaryLabel={t.createPlaylist}
          onPrimary={() => setUploadOpen(true)}
          onSecondary={() => setPlaylistModalOpen(true)}
        />
      )}
    </Box>
  );
};
