import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from "@mui/material";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import QueueMusicRoundedIcon from "@mui/icons-material/QueueMusicRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const FooterNav = () => {
  const {
    t,
    activeView,
    currentTrack,
    searchOpen,
    setSearchOpen,
    setUploadOpen,
    toggleLanguage,
    navigateTo,
  } = useAppContext();

  return (
    <Paper
      elevation={8}
      className={`bottom-hub ${currentTrack ? "bottom-hub-player-open" : ""}`}
    >
      <BottomNavigation
        showLabels
        value={activeView}
        className="bottom-navigation"
      >
        <BottomNavigationAction
          label={t.home}
          icon={<HomeRoundedIcon />}
          value="home"
          onClick={() => navigateTo("home")}
        />
        <BottomNavigationAction
          label={t.favorites}
          icon={<FavoriteRoundedIcon />}
          value="favorites"
          onClick={() => navigateTo("favorites")}
        />
        <BottomNavigationAction
          label={t.search}
          icon={<SearchRoundedIcon />}
          onClick={() => setSearchOpen(!searchOpen)}
        />
        <BottomNavigationAction
          label={t.upload}
          icon={<AddRoundedIcon />}
          value="upload"
          className="upload-action"
          onClick={() => setUploadOpen(true)}
        />
        <BottomNavigationAction
          label={t.playlists}
          icon={<QueueMusicRoundedIcon />}
          value="playlists"
          onClick={() => navigateTo("playlists")}
        />
        <BottomNavigationAction
          label={t.language}
          icon={<TranslateRoundedIcon />}
          onClick={toggleLanguage}
        />
      </BottomNavigation>
    </Paper>
  );
};
