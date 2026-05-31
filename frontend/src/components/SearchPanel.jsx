import { Box, Chip, TextField } from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useAppContext } from "../context/AppContext.jsx";

export const SearchPanel = () => {
  const {
    t,
    searchOpen,
    searchTerm,
    setSearchTerm,
    genres,
    selectedGenre,
    setSelectedGenre,
  } = useAppContext();

  return (
    <Box className={`search-panel ${searchOpen ? "search-panel-open" : ""}`}>
      <TextField
        fullWidth
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder={t.searchPlaceholder}
        variant="outlined"
        InputProps={{
          startAdornment: <SearchRoundedIcon className="search-icon" />,
        }}
      />
      <Box className="genre-chip-grid">
        {genres.map((genre) => (
          <Chip
            key={genre}
            label={genre === "all" ? t.allGenres : genre}
            clickable
            color={selectedGenre === genre ? "primary" : "default"}
            variant={selectedGenre === genre ? "filled" : "outlined"}
            onClick={() => setSelectedGenre(genre)}
          />
        ))}
      </Box>
    </Box>
  );
};
