import React, {useEffect, useState} from 'react';
import { Grid, Typography } from '@mui/material';

interface TeamDisplayProps {
  homeName: string;
  homeLogo: string;
  guestName: string;
  guestLogo: string;
}

const TeamDisplay: React.FC<TeamDisplayProps> = ({ homeName, homeLogo, guestName, guestLogo }) => {

  return (
    <Grid container direction="column" alignItems="center" justifyContent="center">
      <Grid item>
        <Grid container spacing={2} alignItems="center" justifyContent="center">
          <Grid item>
            {homeLogo ? (
                <img
                    src={`data:image/png;base64,${homeLogo}`}
                    alt={homeName}
                    style={{ width: '50px', height: '50px' }}
                />
            ) : (
                <div style={{ width: '50px', height: '50px', backgroundColor: '#f0f0f0' }} />
            )}
          </Grid>
          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              {homeName.replaceAll(' ', '').toUpperCase().substring(0, 3)}
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              :
            </Typography>
          </Grid>

          <Grid item>
            <Typography variant="h4" component="span" style={{ margin: '0 8px' }}>
              {guestName.replaceAll(' ', '').toUpperCase().substring(0, 3)}
            </Typography>
          </Grid>

          <Grid item>
            {guestLogo ? (
                <img
                    src={`data:image/png;base64,${guestLogo}`}
                    alt={guestName}
                    style={{ width: '50px', height: '50px' }}
                />
            ) : (
                <div style={{ width: '50px', height: '50px', backgroundColor: '#f0f0f0' }} />
            )}
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default TeamDisplay;
