import AdminNavbar from "../../components/admin/AdminNavbar";
import { Box, Typography } from "@mui/material";
import { League } from "../../data/League";
import { useEffect, useState } from "react";
import axios from "axios";
import LeagueSidebar from "../../components/admin/leagues/LeagueSidebar";
import LeagueOverview from "../../components/admin/leagues/LeagueOverview";
import API_BASE_URL from "../../config/api";

export default function Leagues() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [selectedLeague, setSelectedLeague] = useState<League | null>(null);

  useEffect(() => {
    axios
      .get<League[]>(`${API_BASE_URL}/api/league`)
      .then((response) => {
        setLeagues(response.data);
      })
      .catch((error) => {
        console.error("Failed to fetch leagues:", error);
      });
  }, []);

  const handleLeagueClick = (league: League) => {
    setSelectedLeague(league);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <AdminNavbar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, overflow: "auto" }}>
        {selectedLeague ? (
          <LeagueOverview leagueId={selectedLeague.id} league={selectedLeague} />
        ) : (
          <Typography variant="subtitle1" gutterBottom>
            Selektiere eine Liga aus der Liste
          </Typography>
        )}
      </Box>
      <LeagueSidebar leagues={leagues} onLeagueClick={handleLeagueClick} />
    </Box>
  );
}
