import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../i18n/translations.js";
import { playlistApi, trackApi } from "../services/api.js";
import { getPaletteFromImage } from "../utils/colors.js";

const AppContext = createContext(null);

const storedTrackKey = "viby.currentTrack";
const storedLanguageKey = "viby.language";
const storedAutoPickKey = "viby.autoPickEnabled";

const defaultPalette = {
  primary: "#101418",
  secondary: "#1c2631",
  accent: "#7dd3fc",
  text: "#f8fafc"
};

const updatePlaylistTrack = (playlists, updatedTrack) => {
  return playlists.map((playlist) => ({
    ...playlist,
    tracks: playlist.tracks.map((track) => (track.id === updatedTrack.id ? updatedTrack : track))
  }));
};

const replacePlaylist = (playlists, updatedPlaylist) => {
  const exists = playlists.some((playlist) => playlist.id === updatedPlaylist.id);

  if (!exists) {
    return [updatedPlaylist, ...playlists];
  }

  return playlists.map((playlist) => (playlist.id === updatedPlaylist.id ? updatedPlaylist : playlist));
};

const removeTrackFromPlaylists = (playlists, trackId) => {
  return playlists.map((playlist) => ({
    ...playlist,
    tracks: playlist.tracks.filter((track) => track.id !== trackId)
  }));
};

export const AppProvider = ({ children }) => {
  const [tracks, setTracks] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [uploadError, setUploadError] = useState("");
  const [playlistError, setPlaylistError] = useState("");
  const [currentTrack, setCurrentTrack] = useState(() => {
    const savedTrack = localStorage.getItem(storedTrackKey);
    return savedTrack ? JSON.parse(savedTrack) : null;
  });
  const [playbackRequest, setPlaybackRequest] = useState(0);
  const [playerVisible, setPlayerVisible] = useState(() => Boolean(localStorage.getItem(storedTrackKey)));
  const [language, setLanguage] = useState(() => localStorage.getItem(storedLanguageKey) || "ua");
  const [autoPickEnabled, setAutoPickEnabled] = useState(() => localStorage.getItem(storedAutoPickKey) === "true");
  const [activeView, setActiveView] = useState("home");
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false);
  const [playlistTargetTrack, setPlaylistTargetTrack] = useState(null);
  const [deleteTargetTrack, setDeleteTargetTrack] = useState(null);
  const [deleteTargetPlaylist, setDeleteTargetPlaylist] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [deletePlaylistError, setDeletePlaylistError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [palette, setPalette] = useState(defaultPalette);

  const t = translations[language];

  const loadLibrary = async () => {
    setIsLoading(true);
    const [loadedTracks, loadedPlaylists] = await Promise.all([trackApi.getTracks(), playlistApi.getPlaylists()]);
    setTracks(loadedTracks);
    setPlaylists(loadedPlaylists);
    setIsLoading(false);
  };

  useEffect(() => {
    loadLibrary().catch(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(storedLanguageKey, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(storedAutoPickKey, String(autoPickEnabled));
  }, [autoPickEnabled]);

  useEffect(() => {
    if (currentTrack) {
      localStorage.setItem(storedTrackKey, JSON.stringify(currentTrack));
      getPaletteFromImage(currentTrack.coverUrl).then(setPalette);
      return;
    }

    localStorage.removeItem(storedTrackKey);
    setPalette(defaultPalette);
  }, [currentTrack]);

  useEffect(() => {
    if (!currentTrack || !tracks.length) {
      return;
    }

    const syncedTrack = tracks.find((track) => track.id === currentTrack.id);

    if (syncedTrack && JSON.stringify(syncedTrack) !== JSON.stringify(currentTrack)) {
      setCurrentTrack(syncedTrack);
    }
  }, [tracks, currentTrack]);

  const favoriteTracks = useMemo(() => tracks.filter((track) => track.isFavorite), [tracks]);

  const genres = useMemo(() => {
    const uniqueGenres = new Set(tracks.map((track) => track.genre).filter(Boolean));
    return ["all", ...Array.from(uniqueGenres).sort((first, second) => first.localeCompare(second))];
  }, [tracks]);

  const visibleTracks = useMemo(() => {
    const sourceTracks = activeView === "favorites" ? favoriteTracks : tracks;
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();

    return sourceTracks.filter((track) => {
      const matchesSearch =
        !normalizedSearchTerm ||
        track.title.toLowerCase().includes(normalizedSearchTerm) ||
        track.author.toLowerCase().includes(normalizedSearchTerm);

      const matchesGenre = selectedGenre === "all" || track.genre === selectedGenre;

      return matchesSearch && matchesGenre;
    });
  }, [activeView, favoriteTracks, tracks, searchTerm, selectedGenre]);

  const selectedPlaylist = useMemo(() => {
    return playlists.find((playlist) => playlist.id === selectedPlaylistId) || null;
  }, [playlists, selectedPlaylistId]);

  const playbackQueue = useMemo(() => {
    if (activeView === "playlists" && selectedPlaylist?.tracks.length) {
      return selectedPlaylist.tracks;
    }

    if (visibleTracks.length) {
      return visibleTracks;
    }

    return tracks;
  }, [activeView, selectedPlaylist, tracks, visibleTracks]);

  const selectTrack = (track, options = { autoplay: true }) => {
    setCurrentTrack(track);
    setPlayerVisible(true);

    if (options.autoplay) {
      setPlaybackRequest((currentRequest) => currentRequest + 1);
    }
  };

  const pickAutomaticTrack = () => {
    if (!currentTrack || tracks.length < 2) {
      return null;
    }

    const currentGenre = String(currentTrack.genre || "").trim().toLowerCase();
    const queueTrackIds = new Set(playbackQueue.map((track) => track.id));
    const candidates = tracks.filter((track) => track.id !== currentTrack.id);

    if (!candidates.length) {
      return null;
    }

    return candidates
      .map((track) => {
        const trackGenre = String(track.genre || "").trim().toLowerCase();
        const score =
          (currentGenre && trackGenre === currentGenre ? 4 : 0) +
          (track.isFavorite ? 2 : 0) +
          (queueTrackIds.has(track.id) ? 1 : 0) +
          Math.random();

        return { track, score };
      })
      .sort((first, second) => second.score - first.score)[0].track;
  };

  const playAutomaticTrack = () => {
    const nextTrack = pickAutomaticTrack();

    if (!nextTrack) {
      return false;
    }

    selectTrack(nextTrack, { autoplay: true });
    return true;
  };

  const playAdjacentTrack = (direction) => {
    if (!currentTrack || playbackQueue.length < 2) {
      return false;
    }

    const currentTrackIndex = playbackQueue.findIndex((track) => track.id === currentTrack.id);
    const baseTrackIndex = currentTrackIndex >= 0 ? currentTrackIndex : 0;
    const nextTrackIndex = (baseTrackIndex + direction + playbackQueue.length) % playbackQueue.length;
    const nextTrack = playbackQueue[nextTrackIndex];

    if (!nextTrack || nextTrack.id === currentTrack.id) {
      return false;
    }

    selectTrack(nextTrack, { autoplay: true });
    return true;
  };

  const playPreviousTrack = () => {
    return playAdjacentTrack(-1);
  };

  const playQueuedNextTrack = () => {
    return playAdjacentTrack(1);
  };

  const playNextTrack = () => {
    if (autoPickEnabled && playAutomaticTrack()) {
      return true;
    }

    return playQueuedNextTrack();
  };

  const toggleAutoPick = () => {
    setAutoPickEnabled((currentValue) => !currentValue);
  };

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => (currentLanguage === "ua" ? "en" : "ua"));
  };

  const navigateTo = (view) => {
    setActiveView(view);
    setSearchOpen(false);
    setSelectedPlaylistId(null);

    if (view === "home") {
      setSearchTerm("");
      setSelectedGenre("all");
    }
  };

  const uploadTrack = async (payload) => {
    setUploadError("");
    const createdTrack = await trackApi.createTrack(payload);
    setTracks((currentTracks) => [createdTrack, ...currentTracks]);
    setCurrentTrack(createdTrack);
    return createdTrack;
  };

  const toggleFavorite = async (track) => {
    const updatedTrack = await trackApi.toggleFavorite(track.id);
    setTracks((currentTracks) => currentTracks.map((currentTrackItem) => (currentTrackItem.id === updatedTrack.id ? updatedTrack : currentTrackItem)));
    setPlaylists((currentPlaylists) => updatePlaylistTrack(currentPlaylists, updatedTrack));
    setCurrentTrack((currentTrackItem) => (currentTrackItem?.id === updatedTrack.id ? updatedTrack : currentTrackItem));
  };

  const createPlaylist = async (payload) => {
    setPlaylistError("");
    const playlist = await playlistApi.createPlaylist(payload);
    setPlaylists((currentPlaylists) => [playlist, ...currentPlaylists]);
    return playlist;
  };

  const openAddToPlaylist = (track) => {
    setPlaylistTargetTrack(track);
    setPlaylistError("");
  };

  const closeAddToPlaylist = () => {
    setPlaylistTargetTrack(null);
    setPlaylistError("");
  };

  const requestDeleteTrack = (track) => {
    setDeleteTargetTrack(track);
    setDeleteError("");
  };

  const closeDeleteTrack = () => {
    setDeleteTargetTrack(null);
    setDeleteError("");
  };

  const requestDeletePlaylist = (playlist) => {
    setDeleteTargetPlaylist(playlist);
    setDeletePlaylistError("");
  };

  const closeDeletePlaylist = () => {
    setDeleteTargetPlaylist(null);
    setDeletePlaylistError("");
  };

  const addTrackToPlaylist = async (playlistId, trackId = playlistTargetTrack?.id) => {
    if (!playlistId || !trackId) {
      return null;
    }

    setPlaylistError("");
    const playlist = await playlistApi.addTrack({ playlistId, trackId });
    setPlaylists((currentPlaylists) => replacePlaylist(currentPlaylists, playlist));
    return playlist;
  };

  const deleteTrack = async (track = deleteTargetTrack) => {
    if (!track?.id) {
      return null;
    }

    setDeleteError("");
    const deletedTrack = await trackApi.deleteTrack(track.id);
    setTracks((currentTracks) => currentTracks.filter((currentTrackItem) => currentTrackItem.id !== deletedTrack.id));
    setPlaylists((currentPlaylists) => removeTrackFromPlaylists(currentPlaylists, deletedTrack.id));
    setCurrentTrack((currentTrackItem) => (currentTrackItem?.id === deletedTrack.id ? null : currentTrackItem));
    setPlayerVisible((currentVisible) => (currentTrack?.id === deletedTrack.id ? false : currentVisible));
    setDeleteTargetTrack(null);
    return deletedTrack;
  };

  const deletePlaylist = async (playlist = deleteTargetPlaylist) => {
    if (!playlist?.id) {
      return null;
    }

    setDeletePlaylistError("");
    const deletedPlaylist = await playlistApi.deletePlaylist(playlist.id);
    setPlaylists((currentPlaylists) => currentPlaylists.filter((currentPlaylist) => currentPlaylist.id !== deletedPlaylist.id));
    setSelectedPlaylistId((currentPlaylistId) => (currentPlaylistId === deletedPlaylist.id ? null : currentPlaylistId));
    setDeleteTargetPlaylist(null);
    return deletedPlaylist;
  };

  const value = {
    tracks,
    playlists,
    favoriteTracks,
    visibleTracks,
    selectedPlaylist,
    playbackQueue,
    genres,
    isLoading,
    currentTrack,
    playbackRequest,
    playerVisible,
    language,
    autoPickEnabled,
    activeView,
    selectedPlaylistId,
    t,
    searchOpen,
    uploadOpen,
    playlistModalOpen,
    playlistTargetTrack,
    deleteTargetTrack,
    deleteTargetPlaylist,
    searchTerm,
    selectedGenre,
    uploadError,
    playlistError,
    deleteError,
    deletePlaylistError,
    palette,
    setSearchOpen,
    setUploadOpen,
    setPlaylistModalOpen,
    setSearchTerm,
    setSelectedGenre,
    setSelectedPlaylistId,
    setPlayerVisible,
    setUploadError,
    setPlaylistError,
    setDeleteError,
    setDeletePlaylistError,
    selectTrack,
    playNextTrack,
    playPreviousTrack,
    playQueuedNextTrack,
    playAutomaticTrack,
    toggleAutoPick,
    toggleLanguage,
    navigateTo,
    uploadTrack,
    toggleFavorite,
    createPlaylist,
    openAddToPlaylist,
    closeAddToPlaylist,
    addTrackToPlaylist,
    requestDeleteTrack,
    closeDeleteTrack,
    deleteTrack,
    requestDeletePlaylist,
    closeDeletePlaylist,
    deletePlaylist
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
};
