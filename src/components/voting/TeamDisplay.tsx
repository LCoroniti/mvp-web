import React from 'react';
import { Grid, Typography } from '@mui/material';

interface TeamDisplayProps {
  teamAName: string;
  teamALogo: string;
  teamBName: string;
  teamBLogo: string;
}

const TeamDisplay: React.FC<TeamDisplayProps> = ({ teamAName, teamALogo, teamBName, teamBLogo }) => {
  return (
    <Grid container direction="column" alignItems="center" justifyContent="center">
      <Grid item>
        <Grid container spacing={2} alignItems="center" justifyContent="center">
          <Grid item>
            <img src={teamALogo} alt={teamAName} style={{ width: '50px', height: '50px' }} />
          </Grid>
          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              {teamAName}
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              :
            </Typography>
          </Grid>

          {/* Team B Name */}
          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              {teamBName}
            </Typography>
          </Grid>

          {/* Team B Logo */}
          <Grid item>
            <img src={teamBLogo} alt={teamBName} style={{ width: '50px', height: '50px' }} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default TeamDisplay;
