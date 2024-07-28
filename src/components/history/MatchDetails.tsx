import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Typography} from "@mui/material";
import React from "react";
import {Goal, Match} from "../../pages/History";

interface MatchDetailsProps {
    match: Match;
    handleClose: () => void;
}

const MatchDetails: React.FC<MatchDetailsProps> = ({ match, handleClose }) => {
    return (
        <Dialog open={true} onClose={handleClose} fullWidth maxWidth="sm"  >
            <DialogTitle style={{color: "rgb(91, 152, 102)"}}>Match Details</DialogTitle>
            <DialogContent>
                <DialogContentText style={{color:"black"}}>
                    <Typography variant="h6">Date: {match.date}</Typography>
                    <Typography variant="h6">Score: {match.score}</Typography>
                    <Typography variant="h6">Player of the Match: {match.playerOfTheMatch}</Typography>
                    <Typography variant="body1"> Anna - 82%</Typography>
                    <Typography variant="body1"> Max - 9%</Typography>
                    <Typography variant="subtitle1">Tore:</Typography>
                    {match.goals.map((goal: Goal, index: number) => (
                        <Typography key={index} variant="body2">
                            {goal.scorer} - {goal.number}
                        </Typography>
                    ))}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} color="primary">
                    Schließen
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default MatchDetails;