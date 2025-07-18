import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Menu,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";

import { Match } from "../../../data/Match";
import API_BASE_URL from "../../../config/api";

interface LeagueMatchesProps {
  leagueId: string;
}

const headers = [
  "Datum",
  "Heim",
  "Gast",
  "Tore Heim",
  "Tore Gast",
  "NuLiga Spiel ID",
];

const LeagueMatches: React.FC<LeagueMatchesProps> = ({ leagueId }) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  // State for context menu
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editValues, setEditValues] = useState<Match | null>(null);

  // Snackbar state
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorSnackbarOpen, setErrorSnackbarOpen] = useState(false);

  useEffect(() => {
    const fetchMatches = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/match?leagueId=${leagueId}`
        );
        const data = await response.json();
        data.sort(
          (a: Match, b: Match) =>
            new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime()
        );
        setMatches(data);
      } catch (error) {
        console.error("Error fetching matches:", error);
        setMatches([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [leagueId]);

  // Context menu handlers
  const handleRowContextMenu = (
    event: React.MouseEvent<HTMLTableRowElement>,
    match: Match
  ) => {
    event.preventDefault();
    setSelectedMatch(match);
    setMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  // Open dialog to edit the selected match
  const handleEditMatch = () => {
    if (selectedMatch) {
      setEditValues({ ...selectedMatch });
      setDialogOpen(true);
    }
    setMenuAnchorEl(null);
  };

  // Handle form input changes inside dialog
  const handleFieldChange = (field: keyof Match, value: any) => {
    if (!editValues) return;

    // Special handling for nested objects like teams
    if (field === "homeTeam" || field === "guestTeam") {
      setEditValues(
        (prev) =>
          prev && {
            ...prev,
            [field]: { ...prev[field], name: value },
          }
      );
    } else {
      setEditValues(
        (prev) =>
          prev && {
            ...prev,
            [field]: value,
          }
      );
    }
  };

  // Save changes
  const handleDialogSave = async () => {
    if (!editValues) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/match/${editValues.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editValues),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update match");
      }

      // Update match in local state
      setMatches((prev) =>
        prev.map((m) => (m.id === editValues.id ? editValues : m))
      );

      setSnackbarOpen(true);
    } catch (error) {
      console.error(error);
      setErrorSnackbarOpen(true);
    } finally {
      setDialogOpen(false);
    }
  };

  const handleDialogCancel = () => {
    setDialogOpen(false);
  };

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Spiele
      </Typography>

      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height={200}
        >
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                {headers.map((header) => (
                  <TableCell key={header} sx={{ fontWeight: "bold" }}>
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {matches.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    Keine Spiele gefunden
                  </TableCell>
                </TableRow>
              ) : (
                matches.map((match) => {
                  const date = new Date(match.matchDate);
                  return (
                    <TableRow
                      key={match.id}
                      onContextMenu={(e) => handleRowContextMenu(e, match)}
                      sx={{ cursor: "context-menu" }}
                    >
                      <TableCell>
                        {date.toLocaleDateString("de-DE", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })}{" "}
                        {date.toLocaleTimeString("de-DE", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </TableCell>
                      <TableCell>{match.homeTeam.name}</TableCell>
                      <TableCell>{match.guestTeam.name}</TableCell>
                      <TableCell>{match.homeGoals}</TableCell>
                      <TableCell>{match.guestGoals}</TableCell>
                      <TableCell>{match.nuligaMatchId}</TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditMatch}>Eintrag bearbeiten</MenuItem>
      </Menu>

      {/* Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleDialogCancel}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Spiel bearbeiten</DialogTitle>
        <DialogContent>
          {editValues && (
            <>
              {/* Match Date */}
              <TextField
                fullWidth
                margin="dense"
                label="Datum & Zeit"
                type="datetime-local"
                value={new Date(editValues.matchDate)
                  .toISOString()
                  .slice(0, 16)}
                onChange={(e) =>
                  handleFieldChange(
                    "matchDate",
                    new Date(e.target.value).toISOString()
                  )
                }
              />

              {/* Home Team Name */}
              <TextField
                fullWidth
                margin="dense"
                label="Heim"
                value={editValues.homeTeam.name}
                onChange={(e) => handleFieldChange("homeTeam", e.target.value)}
              />

              {/* Guest Team Name */}
              <TextField
                fullWidth
                margin="dense"
                label="Gast"
                value={editValues.guestTeam.name}
                onChange={(e) => handleFieldChange("guestTeam", e.target.value)}
              />

              {/* Home Goals */}
              <TextField
                fullWidth
                margin="dense"
                label="Tore Heim"
                type="number"
                value={editValues.homeGoals}
                onChange={(e) =>
                  handleFieldChange("homeGoals", Number(e.target.value))
                }
              />

              {/* Guest Goals */}
              <TextField
                fullWidth
                margin="dense"
                label="Tore Gast"
                type="number"
                value={editValues.guestGoals}
                onChange={(e) =>
                  handleFieldChange("guestGoals", Number(e.target.value))
                }
              />

              {/* NuLiga Match ID */}
              <TextField
                fullWidth
                margin="dense"
                label="NuLiga Spiel ID"
                value={editValues.nuligaMatchId || ""}
                onChange={(e) =>
                  handleFieldChange("nuligaMatchId", e.target.value)
                }
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Abbrechen</Button>
          <Button variant="contained" onClick={handleDialogSave}>
            Speichern
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
          Spiel erfolgreich aktualisiert!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={errorSnackbarOpen}
        autoHideDuration={3000}
        onClose={() => setErrorSnackbarOpen(false)}
      >
        <Alert severity="error" onClose={() => setErrorSnackbarOpen(false)}>
          Fehler beim Aktualisieren des Spiels!
        </Alert>
      </Snackbar>
    </>
  );
};

export default LeagueMatches;
