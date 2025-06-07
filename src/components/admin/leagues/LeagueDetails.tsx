import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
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
import API_BASE_URL from "../../../config/api";
import { League } from "../../../data/League";

interface LeagueDetailsProps {
  league: League;
}

const headerLabels: Record<keyof League, string> = {
  id: "ID",
  name: "Name",
  leaguePlanUrl: "Nuliga URL",
  groupdId: "Gruppen ID",
  season: "Saison",
};

const LeagueDetails: React.FC<LeagueDetailsProps> = ({ league }) => {
  const [editableLeague, setEditableLeague] = useState<League>(league);
  const [editValues, setEditValues] = useState<League>(league);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [menuAnchorEl, setMenuAnchorEl] = useState<null | HTMLElement>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorSnackbarOpen, setErrorSnackbarOpen] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [helperTexts, setHelperTexts] = useState<Record<string, string>>({});

  const fields = Object.keys(league) as (keyof League)[];

  const handleRowContextMenu = (
    event: React.MouseEvent<HTMLTableRowElement>
  ) => {
    event.preventDefault();
    setMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleEditRow = () => {
    setEditValues({ ...editableLeague });
    setDialogOpen(true);
    setMenuAnchorEl(null);
  };

  const handleFieldChange = (field: keyof League, value: string) => {
    setEditValues((prev) => ({ ...prev, [field]: value }));

    if (field === "season") {
      const seasonRegex = /^\d{2}\/\d{2}$/;
      const isValid = seasonRegex.test(value);
      setFieldErrors((prev) => ({ ...prev, [field]: !isValid }));
      setHelperTexts((prev) => ({
        ...prev,
        [field]: isValid ? "" : "Format muss '23/24' sein",
      }));
    } else {
      setFieldErrors((prev) => ({ ...prev, [field]: false }));
      setHelperTexts((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleDialogCancel = () => {
    setDialogOpen(false);
  };

  const handleDialogSave = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/league/${editValues.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(editValues),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update league");
      }
      setEditableLeague(editValues);
      setSnackbarOpen(true);
    } catch (error) {
      console.error(error);
      setErrorSnackbarOpen(true);
    } finally {
      setDialogOpen(false);
    }
  };

  return (
    <>
      <Typography variant="h5" sx={{ pb: 2 }}>
        {editableLeague.name}
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {fields.map((field) => (
                <TableCell key={field} sx={{ fontWeight: "bold" }}>
                  {headerLabels[field] || field}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow
              onContextMenu={handleRowContextMenu}
              sx={{ cursor: "context-menu" }}
            >
              {fields.map((field) => (
                <TableCell key={field}>{editableLeague[field]}</TableCell>
              ))}
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditRow}>Eintrag bearbeiten</MenuItem>
      </Menu>

      {/* Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleDialogCancel}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Eintrag bearbeiten</DialogTitle>
        <DialogContent>
          {fields.map((field) => (
            <TextField
              key={field}
              fullWidth
              margin="dense"
              label={headerLabels[field]}
              value={editValues[field]}
              onChange={(e) => handleFieldChange(field, e.target.value)}
              disabled={field === "id"}
              error={fieldErrors[field] || false}
              helperText={helperTexts[field] || ""}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Abbrechen</Button>
          <Button
            variant="contained"
            onClick={handleDialogSave}
            disabled={Object.values(fieldErrors).some(Boolean)}
          >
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
          Liga erfolgreich aktualisiert!
        </Alert>
      </Snackbar>

      {/* Error Snackbar */}
      <Snackbar
        open={errorSnackbarOpen}
        autoHideDuration={3000}
        onClose={() => setErrorSnackbarOpen(false)}
      >
        <Alert severity="error" onClose={() => setErrorSnackbarOpen(false)}>
          Fehler beim Aktualisieren der Liga!
        </Alert>
      </Snackbar>
    </>
  );
};

export default LeagueDetails;
