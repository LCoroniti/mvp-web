import LeagueDetails from "./LeagueDetails";
import LeagueMatches from "./LeagueMatches";
import { League } from "../../../data/League"; // adjust path as needed
import { Box } from "@mui/material";

interface LeagueOverviewProps {
  leagueId: string;
  league: League;
}

const LeagueOverview: React.FC<LeagueOverviewProps> = ({ leagueId, league }) => {
  if (!league) return <div>League not found</div>;

  return (
    <Box sx={{ p: 2 }}>
      <LeagueDetails league={league} />
      <Box sx={{ mt: 4 }}>
        <LeagueMatches leagueId={leagueId} />
      </Box>
    </Box>
  );
};

export default LeagueOverview;
