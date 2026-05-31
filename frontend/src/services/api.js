const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const resolveAssetUrl = (url) => {
  if (!url) {
    return "";
  }

  if (url.startsWith("http")) {
    return url;
  }

  return `${API_BASE_URL}${url}`;
};

const normalizeTrack = (track) => ({
  ...track,
  mp3Url: resolveAssetUrl(track.mp3Url),
  coverUrl: resolveAssetUrl(track.coverUrl),
});

const normalizePlaylist = (playlist) => ({
  ...playlist,
  coverUrl: resolveAssetUrl(playlist.coverUrl),
  tracks: (playlist.tracks || []).map((playlistTrack) =>
    normalizeTrack(playlistTrack.track || playlistTrack),
  ),
});

export const trackApi = {
  getTracks: async () => {
    const response = await fetch(`${API_BASE_URL}/api/tracks`);

    if (!response.ok) {
      throw new Error("Unable to fetch tracks");
    }

    const tracks = await response.json();
    return tracks.map(normalizeTrack);
  },
  createTrack: async (payload) => {
    const formData = new FormData();
    formData.append("title", payload.title);
    formData.append("author", payload.author);
    formData.append("genre", payload.genre);
    formData.append("mp3", payload.mp3);
    formData.append("cover", payload.cover);

    const response = await fetch(`${API_BASE_URL}/api/tracks`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Unable to upload track");
    }

    const track = await response.json();
    return normalizeTrack(track);
  },
  toggleFavorite: async (trackId) => {
    const response = await fetch(
      `${API_BASE_URL}/api/tracks/${trackId}/favorite`,
      {
        method: "PATCH",
      },
    );

    if (!response.ok) {
      throw new Error("Unable to update favorite");
    }

    const track = await response.json();
    return normalizeTrack(track);
  },
  deleteTrack: async (trackId) => {
    const response = await fetch(`${API_BASE_URL}/api/tracks/${trackId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Unable to delete track");
    }

    const track = await response.json();
    return normalizeTrack(track);
  },
};

export const playlistApi = {
  getPlaylists: async () => {
    const response = await fetch(`${API_BASE_URL}/api/playlists`);

    if (!response.ok) {
      throw new Error("Unable to fetch playlists");
    }

    const playlists = await response.json();
    return playlists.map(normalizePlaylist);
  },
  createPlaylist: async (payload) => {
    const response = await fetch(`${API_BASE_URL}/api/playlists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Unable to create playlist");
    }

    const playlist = await response.json();
    return normalizePlaylist(playlist);
  },
  addTrack: async ({ playlistId, trackId }) => {
    const response = await fetch(
      `${API_BASE_URL}/api/playlists/${playlistId}/tracks`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ trackId }),
      },
    );

    if (!response.ok) {
      throw new Error("Unable to add track");
    }

    const playlist = await response.json();
    return normalizePlaylist(playlist);
  },
  deletePlaylist: async (playlistId) => {
    const response = await fetch(`${API_BASE_URL}/api/playlists/${playlistId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Unable to delete playlist");
    }

    const playlist = await response.json();
    return normalizePlaylist(playlist);
  },
};
