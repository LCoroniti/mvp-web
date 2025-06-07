import React, { useState } from "react";
import { League } from "../../../data/League";

interface LeagueSidebarProps {
  leagues: League[];
  onLeagueClick: (league: League) => void;
}

const LeagueSidebar: React.FC<LeagueSidebarProps> = ({
  leagues,
  onLeagueClick,
}) => {
  const [selectedLeagueId, setSelectedLeagueId] = useState<string | null>(null);

  const handleClick = (league: League) => {
    setSelectedLeagueId(league.id);
    onLeagueClick(league);
  };

  // Group leagues by season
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
    <div style={styles.sidebar}>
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
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  sidebar: {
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
