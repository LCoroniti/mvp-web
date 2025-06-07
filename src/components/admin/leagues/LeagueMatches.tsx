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
} from "@mui/material";

import { Match } from "../../../data/Match";
import API_BASE_URL from "../../../config/api";

interface LeagueMatchesProps {
  leagueId: string;
}

const LeagueMatches: React.FC<LeagueMatchesProps> = ({ leagueId }) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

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

  const headers = [
    "Datum",
    "Heim",
    "Gast",
    "Tore Heim",
    "Tore Gast",
    "NuLiga Spiel ID",
  ];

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
                    <TableRow key={match.id}>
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
    </>
  );
};

export default LeagueMatches;
