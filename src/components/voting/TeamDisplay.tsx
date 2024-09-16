import React, {useEffect, useState} from 'react';
import { Grid, Typography } from '@mui/material';

interface TeamDisplayProps {
  homeName: string;
  homeLogoUrl: string;
  awayName: string;
  awayLogoUrl: string;
}

const TeamDisplay: React.FC<TeamDisplayProps> = ({ homeName, homeLogoUrl, awayName, awayLogoUrl }) => {
  const [homeLogo, setHomeLogo] = useState<string | null>(null);
  const [awayLogo, setAwayLogo] = useState<string | null>(null);

  useEffect(() => {
    const fetchLogos = async () => {
      try {
        const apiUrl = 'http://localhost:8080/api/images';

        if (homeLogoUrl) {
          // Fetch the home logo through the API
          const response = await fetch(`${apiUrl}?imageUrl=${encodeURIComponent(homeLogoUrl)}`);
          if (response.ok) {
            const logoData = await response.blob();
            setHomeLogo(URL.createObjectURL(logoData));
          } else {
            console.error('Error fetching home team logo:', response.statusText);
            setHomeLogo(null);
          }
        }

        if (awayLogoUrl) {
          // Fetch the away logo through the API
          const response = await fetch(`${apiUrl}?imageUrl=${encodeURIComponent(awayLogoUrl)}`);
          if (response.ok) {
            const logoData = await response.blob();
            setAwayLogo(URL.createObjectURL(logoData));
          } else {
            console.error('Error fetching away team logo:', response.statusText);
            setAwayLogo(null);
          }
        }
      } catch (error) {
        console.error('Error fetching team logos:', error);
        setHomeLogo(null);
        setAwayLogo(null);
      }
    };

    fetchLogos();
  }, [homeLogoUrl, awayLogoUrl]);

  return (
    <Grid container direction="column" alignItems="center" justifyContent="center">
      <Grid item>
        <Grid container spacing={2} alignItems="center" justifyContent="center">
          <Grid item>
            {homeLogo ? (
                <img
                    src={homeLogo}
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
              {awayName.replaceAll(' ', '').toUpperCase().substring(0, 3)}
            </Typography>
          </Grid>

          <Grid item>
            {awayLogo ? (
                <img
                    src={awayLogo}
                    alt={awayName}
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
