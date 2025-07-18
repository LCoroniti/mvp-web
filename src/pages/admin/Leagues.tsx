import AdminNavbar from "../../components/admin/AdminNavbar";
import { Box, Typography } from "@mui/material";
import { League } from "../../data/League";
import { useEffect, useState, useCallback } from "react"; // Import useCallback
import axios from "axios";
import LeagueSidebar from "../../components/admin/leagues/LeagueSidebar";
import LeagueOverview from "../../components/admin/leagues/LeagueOverview";
import API_BASE_URL from "../../config/api";

export default function Leagues() {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [selectedLeague, setSelectedLeague] = useState<League | null>(null);

  const getSeasonPrefix = useCallback((season: string): number => {
    const match = season.match(/^(\d{2})\/\d{2}$/);
    if (match && match[1]) {
      return parseInt(match[1], 10);
    }
    return 0;
  }, []);

  const sortLeagues = useCallback((leagueList: League[]): League[] => {
    return [...leagueList].sort((a, b) => {
      const seasonPrefixA = getSeasonPrefix(a.season);
      const seasonPrefixB = getSeasonPrefix(b.season);

      // Sort by season prefix in descending order (high to low)
      if (seasonPrefixA !== seasonPrefixB) {
        return seasonPrefixB - seasonPrefixA;
      }
      // If season prefixes are the same, sort by name ascending
      return a.name.localeCompare(b.name);
    });
  }, [getSeasonPrefix]); // Depend on getSeasonPrefix

  // Fetch initial leagues and sort them
  useEffect(() => {
    axios
      .get<League[]>(`${API_BASE_URL}/api/league`)
      .then((response) => {
        setLeagues(sortLeagues(response.data)); // Sort immediately after fetching
      })
      .catch((error) => {
        console.error("Failed to fetch leagues:", error);
      });
  }, [sortLeagues]); // Depend on sortLeagues

  const handleLeagueClick = (league: League) => {
    setSelectedLeague(league);
  };

  // Handle adding a new league and then sort the list
  const handleNewLeagueAdded = (newLeague: League) => {
    setLeagues((prevLeagues) => {
      const updatedLeagues = [...prevLeagues, newLeague];
      return sortLeagues(updatedLeagues); // Sort after adding
    });
    setSelectedLeague(newLeague);
  };

  // Handle updating an existing league and then sort the list
  const handleLeagueUpdated = (updatedLeague: League) => {
    setLeagues((prevLeagues) => {
      const updatedList = prevLeagues.map((league) =>
        league.id === updatedLeague.id ? updatedLeague : league
      );
      return sortLeagues(updatedList); // Sort after updating
    });
    if (selectedLeague && selectedLeague.id === updatedLeague.id) {
      setSelectedLeague(updatedLeague);
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <AdminNavbar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, overflow: "auto" }}>
        {selectedLeague ? (
          <LeagueOverview
            leagueId={selectedLeague.id}
            league={selectedLeague}
            onLeagueUpdated={handleLeagueUpdated}
          />
        ) : (
          <Typography variant="subtitle1" gutterBottom>
            Selektiere eine Liga aus der Liste
          </Typography>
        )}
      </Box>
      <LeagueSidebar
        leagues={leagues} // 'leagues' state is now always sorted
        onLeagueClick={handleLeagueClick}
        onNewLeagueAdded={handleNewLeagueAdded}
      />
    </Box>
  );
}