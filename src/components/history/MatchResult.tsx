import {Button, Grid, Paper, Typography} from "@mui/material";
import TeamDisplay from "../voting/TeamDisplay";
import teamAIcon from "../../assets/logo.webp";
import teamBIcon from "../../assets/rnl.png";
import React from "react";
import {Match} from "../../pages/History";

interface MatchResultProps {
    match: Match;
    onMatchSelect: (match: Match) => void;
}

const MatchResult: React.FC<MatchResultProps> = ({match, onMatchSelect}) => {
    return (
        <Paper style={{ padding: '16px' }}>
        <Grid container alignItems="center" spacing={2}>
            <Grid item>
                <TeamDisplay
                    homeName={match.teamA}
                    homeLogoUrl={teamAIcon}
                    awayName={match.teamB}
                    awayLogoUrl={teamBIcon}
                />
            </Grid>
            <Grid item xs>
                <Typography variant="h5">
                    {match.playerOfTheMatch}
                </Typography>
                <Typography variant="subtitle2">
                    {match.date}
                </Typography>
            </Grid>
            <Grid item>
                <Button variant="contained" color="primary"
                        onClick={() => onMatchSelect(match)}>
                    Details
                </Button>
            </Grid>
        </Grid>
    </Paper>);
}

export default MatchResult;
