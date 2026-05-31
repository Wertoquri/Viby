import { AppBar, Toolbar, Typography } from "@mui/material";
import { useAppContext } from "../context/AppContext.jsx";

export const Header = () => {
  const { t } = useAppContext();

  return (
    <AppBar position="fixed" elevation={0} className="top-header">
      <Toolbar className="top-header-toolbar">
        <Typography variant="h6" component="h1" className="app-title">
          {t.appName}
        </Typography>
      </Toolbar>
    </AppBar>
  );
};
