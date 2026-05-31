import { Box } from "@mui/material";
import { Header } from "./components/Header.jsx";
import { FooterNav } from "./components/FooterNav.jsx";
import { SearchPanel } from "./components/SearchPanel.jsx";
import { TrackGrid } from "./components/TrackGrid.jsx";
import { PlayerPanel } from "./components/PlayerPanel.jsx";
import { UploadModal } from "./components/UploadModal.jsx";
import { CreatePlaylistModal } from "./components/CreatePlaylistModal.jsx";
import { AddToPlaylistModal } from "./components/AddToPlaylistModal.jsx";
import { DeleteTrackDialog } from "./components/DeleteTrackDialog.jsx";
import { DeletePlaylistDialog } from "./components/DeletePlaylistDialog.jsx";
import { useAppContext } from "./context/AppContext.jsx";

export const App = () => {
  const { palette, currentTrack, playerVisible } = useAppContext();
  const playerDocked = Boolean(currentTrack && playerVisible);

  return (
    <Box
      className="app-shell"
      sx={{
        "--app-primary": palette.primary,
        "--app-secondary": palette.secondary,
        "--app-accent": palette.accent,
        "--player-width": playerDocked ? { xs: "0px", md: "360px" } : "0px",
        "--footer-shift": playerDocked ? { xs: "0px", md: "-180px" } : "0px",
        background: `radial-gradient(circle at 85% 15%, ${palette.secondary} 0, transparent 34%), linear-gradient(135deg, ${palette.primary}, #0c1015 68%)`,
      }}
    >
      <Header />
      <SearchPanel />
      <Box component="main" className="main-view">
        <TrackGrid />
      </Box>
      <PlayerPanel />
      <UploadModal />
      <CreatePlaylistModal />
      <AddToPlaylistModal />
      <DeleteTrackDialog />
      <DeletePlaylistDialog />
      <FooterNav />
    </Box>
  );
};
