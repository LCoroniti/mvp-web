import React from 'react';
import {Box, Grid, Typography} from '@mui/material';

export interface MatchDisplayProps {
  homeName: string;
  homeLogo: string;
  guestName: string;
  guestLogo: string;
  homeGoals?: number;
  guestGoals?: number;
}

const MatchDisplay: React.FC<MatchDisplayProps> = ({
                                                       homeName,
                                                       homeLogo,
                                                       guestName,
                                                       guestLogo,
                                                       homeGoals,
                                                       guestGoals,
                                                   }) => {
    const logoSize = '50px';

    const TeamDisplay = ({ name, logo }: { name: string; logo: string }) => (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1,
                textAlign: 'center',
                minWidth: 80,
            }}
        >
            {logo ? (
                <img
                    src={`data:image/png;base64,${logo}`}
                    alt={name}
                    style={{ width: logoSize, height: logoSize, objectFit: 'contain' }}
                />
            ) : (
                <Box sx={{ width: logoSize, height: logoSize, bgcolor: '#f0f0f0', borderRadius: '50%' }} />
            )}
            <Typography
                variant="body2"
                sx={{
                    width: '100%',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                }}
            >
                {name}
            </Typography>
        </Box>
    );

    return (
        <Grid
            container
            alignItems="center"
            sx={{ flexWrap: 'nowrap', textAlign: 'center' }}
        >
            {/* Home Team (takes up flexible space) */}
            <Grid item xs>
                <TeamDisplay name={homeName} logo={homeLogo} />
            </Grid>

            {/* Score (takes only the space it needs) */}
            <Grid item xs="auto">
                <Typography variant="h4" component="div" sx={{ margin: '0 8px' }}>
                    {homeGoals != null && guestGoals != null ? `${homeGoals} : ${guestGoals}` : ' : '}
                </Typography>
            </Grid>

            {/* Guest Team (takes up flexible space) */}
            <Grid item xs>
                <TeamDisplay name={guestName} logo={guestLogo} />
            </Grid>
        </Grid>
    );
};

export default MatchDisplay;
