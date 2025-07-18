// src/components/admin/leagues/LeagueOverview.tsx
import LeagueDetails from "./LeagueDetails";
import LeagueMatches from "./LeagueMatches";
import { League } from "../../../data/League";
import { Box } from "@mui/material";

interface LeagueOverviewProps {
  leagueId: string;
  league: League;
  onLeagueUpdated: (updatedLeague: League) => void; // <--- NEW PROP
}

const LeagueOverview: React.FC<LeagueOverviewProps> = ({ leagueId, league, onLeagueUpdated }) => {
  if (!league) return <div>League not found</div>;

  return (
    <Box sx={{ p: 2 }}>
      <LeagueDetails league={league} onLeagueUpdated={onLeagueUpdated} />
      <Box sx={{ mt: 4 }}>
        <LeagueMatches leagueId={leagueId} />
      </Box>
    </Box>
  );
};

export default LeagueOverview;