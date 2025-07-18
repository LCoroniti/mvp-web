import React, { useState } from "react";
import {
  Fab,
  Snackbar,
  Alert,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { League } from "../../../data/League";
import LeagueFormDialog from "./LeagueFormDialog";
import API_BASE_URL from "../../../config/api";

interface LeagueSidebarProps {
  leagues: League[];
  onLeagueClick: (league: League) => void;
  onNewLeagueAdded: (newLeague: League) => void;
}

const LeagueSidebar: React.FC<LeagueSidebarProps> = ({
  leagues,
  onLeagueClick,
  onNewLeagueAdded,
}) => {
  const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);

  const handleClick = (league: League) => {
    setSelectedLeagueId(league.id);
    onLeagueClick(league);
  };

  const handleOpenAddDialog = () => {
    setAddDialogOpen(true);
  };

  const handleCloseAddDialog = () => {
    setAddDialogOpen(false);
  };

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorSnackbarOpen, setErrorSnackbarOpen] = useState(false);

  const handleSaveNewLeague = async (newLeagueData: League) => {
    try {
      const leagueToSend = { ...newLeagueData, id: "" };

      const response = await fetch(`${API_BASE_URL}/api/league`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(leagueToSend),
      });

      if (!response.ok) {
        throw new Error("Failed to create new league");
      }
      const createdLeague: League = await response.json();
      onNewLeagueAdded(createdLeague);
      setSnackbarOpen(true);
    } catch (error) {
      console.error("Error creating league:", error);
      setErrorSnackbarOpen(true);
    } finally {
      setAddDialogOpen(false);
    }
  };

  const groupedBySeason = leagues.reduce<Record<string, League[]>>(
    (acc, league) => {
      if (!acc[league.season]) {
        acc[league.season] = [];
      }
      acc[league.season].push(league);
      return acc;
    },
    {}
  );

  return (
    <Box sx={styles.sidebar}>
      {Object.entries(groupedBySeason).map(([season, seasonLeagues]) => (
        <div key={season} style={{ marginBottom: "1rem" }}>
          <div style={styles.seasonHeader}>{season}</div>
          {seasonLeagues.map((league) => (
            <div
              key={league.id}
              style={{
                ...styles.item,
                backgroundColor:
                  league.id === selectedLeagueId
                    ? "rgb(91, 152, 102)"
                    : "transparent",
                color: league.id === selectedLeagueId ? "white" : "inherit",
              }}
              onClick={() => handleClick(league)}
            >
              {league.name}
            </div>
          ))}
        </div>
      ))}

      <Fab
        color="secondary"
        aria-label="add"
        sx={{
          position: "absolute",
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
        }}
        onClick={handleOpenAddDialog}
      >
        <AddIcon />
      </Fab>

      <LeagueFormDialog
        open={addDialogOpen}
        onClose={handleCloseAddDialog}
        onSave={handleSaveNewLeague}
        title="Neue Liga hinzufügen"
        initialLeagueData={undefined}
      />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
          Liga erfolgreich hinzugefügt!
        </Alert>
      </Snackbar>

      <Snackbar
        open={errorSnackbarOpen}
        autoHideDuration={3000}
        onClose={() => setErrorSnackbarOpen(false)}
      >
        <Alert severity="error" onClose={() => setErrorSnackbarOpen(false)}>
          Fehler beim Hinzufügen der Liga!
        </Alert>
      </Snackbar>
    </Box>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
    position: "relative",
    right: 0,
    top: 0,
    minWidth: "250px",
    maxWidth: "250px",
    height: "100vh",
    borderLeft: "1px solid #ccc",
    backgroundColor: "white",
    overflowY: "auto",
    padding: "1rem",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    paddingBottom: "80px",
  },
  seasonHeader: {
    fontWeight: "bold",
    fontSize: "1rem",
    margin: "0.5rem 0",
    borderBottom: "1px solid #ddd",
    paddingBottom: "0.25rem",
  },
  item: {
    padding: "0.5rem 1rem",
    marginBottom: "0.25rem",
    cursor: "pointer",
    borderRadius: "4px",
    transition: "background-color 0.2s",
  },
};

export default LeagueSidebar;