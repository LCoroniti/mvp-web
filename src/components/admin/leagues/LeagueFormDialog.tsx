// src/components/LeagueFormDialog.tsx
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { League } from "../../../data/League";

interface LeagueFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (league: League) => void;
  initialLeagueData?: League;
  title: string;
}

const headerLabels: Record<keyof League, string> = {
  id: "ID",
  name: "Name",
  leaguePlanUrl: "NuLiga URL",
  groupdId: "Gruppen ID",
  season: "Saison",
};

// Initial state for a new League (for adding a league)
const initialNewLeague: League = {
  id: "", // Changed to empty string for new ID
  name: "",
  leaguePlanUrl: "",
  groupdId: "",
  season: "",
};

const LeagueFormDialog: React.FC<LeagueFormDialogProps> = ({
  open,
  onClose,
  onSave,
  initialLeagueData,
  title,
}) => {
  const [editValues, setEditValues] = useState<League>(
    initialLeagueData || initialNewLeague
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, boolean>>({});
  const [helperTexts, setHelperTexts] = useState<Record<string, string>>({});

  useEffect(() => {
    setEditValues(initialLeagueData || initialNewLeague);
    setFieldErrors({});
    setHelperTexts({});
  }, [open, initialLeagueData]);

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

  const handleSave = () => {
    let hasError = false;
    const newFieldErrors: Record<string, boolean> = {};
    const newHelperTexts: Record<string, string> = {};

    if (!editValues.name.trim()) {
      newFieldErrors.name = true;
      newHelperTexts.name = "Name ist erforderlich";
      hasError = true;
    }
    if (!editValues.season.trim()) {
      newFieldErrors.season = true;
      newHelperTexts.season = "Saison ist erforderlich";
      hasError = true;
    } else {
      const seasonRegex = /^\d{2}\/\d{2}$/;
      const isValid = seasonRegex.test(editValues.season);
      if (!isValid) {
        newFieldErrors.season = true;
        newHelperTexts.season = "Format muss '23/24' sein";
        hasError = true;
      }
    }

    setFieldErrors(newFieldErrors);
    setHelperTexts(newHelperTexts);

    if (hasError) {
      return;
    }

    onSave(editValues);
  };

  // Ensure 'id' field is correctly handled as a string for display in TextField
  const fieldsToRender = Object.keys(initialNewLeague) as (keyof League)[];
  const isCreateMode = initialLeagueData === undefined;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        {fieldsToRender.map((field) => {
          if (field === "id" && isCreateMode) {
            return null;
          }

          return (
            <TextField
              key={field}
              fullWidth
              margin="dense"
              label={headerLabels[field]}
              value={
                editValues[field] !== undefined && editValues[field] !== null
                  ? String(editValues[field])
                  : ""
              }
              onChange={(e) => handleFieldChange(field, e.target.value)}
              disabled={field === "id"}
              error={fieldErrors[field] || false}
              helperText={helperTexts[field] || ""}
              InputLabelProps={{
                shrink: true,
                sx: { color: "text.primary" },
              }}
            />
          );
        })}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Abbrechen</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={Object.values(fieldErrors).some(Boolean)}
        >
          Speichern
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LeagueFormDialog;
