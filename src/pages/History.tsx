import React, {useState} from 'react';
import {
    Container,
    Typography,
    Grid,
    Paper,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Select,
    MenuItem,
    SelectChangeEvent,
} from '@mui/material';
import teamAIcon from '../assets/logo.webp';
import teamBIcon from '../assets/rnl.png';
import TeamDisplay from '../components/voting/TeamDisplay';

interface Goal {
    scorer: string;
    number: number;
}

interface Match {
    id: number;
    date: string;
    teamA: string;
    teamB: string;
    score: string;
    playerOfTheMatch: string;
    goals: Goal[];
    category: string;
}
const matches : Match[] = [
    {
        id: 1,
        date: '28.07.2024',
        teamA: 'TRT',
        teamB: 'RHN',
        score: '2-1',
        playerOfTheMatch: 'Anna Schmidt',
        goals: [
            { scorer: 'Max Müller', number: 2  },
            { scorer: 'Anna Schmidt', number: 5  },
            { scorer: 'Tom Schulz', number: 8 },
        ],
        category: 'women',
    },
    {
        id: 2,
        date: '28.07.2024',
        teamA: 'TRT',
        teamB: 'RHN',
        score: '3-3',
        playerOfTheMatch: 'Tom Schulz',
        goals: [
            { scorer: 'Max Müller', number: 5 },
            { scorer: 'Anna Schmidt', number: 3 },
            { scorer: 'Tom Schulz', number: 5 },
        ],
        category: 'men',
    },
];

const History = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedMatch, setSelectedMatch] = useState<any>(null);

    const handleCategoryChange = (event: SelectChangeEvent<string>) => {
        setSelectedCategory(event.target.value as string);
    };

    const handleClose = () => {
        setSelectedMatch(null);
    };

    const filteredMatches = selectedCategory === 'all'
        ? matches
        : matches.filter(match => match.category === selectedCategory);
    return (
        <Container style={{ marginTop: '16px' }}>
            <Select
                value={selectedCategory}
                onChange={handleCategoryChange}
                displayEmpty
                fullWidth
                style={{ marginBottom: '16px' }}
            >
                <MenuItem value="all">Alle Mannschaften</MenuItem>
                <MenuItem value="women">Damen</MenuItem>
                <MenuItem value="men">Herren</MenuItem>
            </Select>
            <Grid container spacing={3}>
                {filteredMatches.map((match) => (
                    <Grid item xs={12} key={match.id}>
                        <Paper style={{ padding: '16px' }}>
                            <Grid container alignItems="center" spacing={2}>
                                <Grid item>
                                    <TeamDisplay
                                        teamAName={match.teamA}
                                        teamALogo={teamAIcon}
                                        teamBName={match.teamB}
                                        teamBLogo={teamBIcon}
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
                                            onClick={() => setSelectedMatch(match)}>
                                        Details
                                    </Button>
                                </Grid>
                            </Grid>
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {selectedMatch && (
                <Dialog open={true} onClose={handleClose} fullWidth maxWidth="sm"  >
                    <DialogTitle style={{color:"rgb(91, 152, 102)"}}>Match Details</DialogTitle>
                    <DialogContent>
                        <DialogContentText style={{color:"black"}}>
                            <Typography variant="h6">Date: {selectedMatch.date}</Typography>
                            <Typography variant="h6">Score: {selectedMatch.score}</Typography>
                            <Typography variant="h6">Player of the Match: {selectedMatch.playerOfTheMatch}</Typography>
                            <Typography variant="subtitle1">Tore:</Typography>
                            {selectedMatch.goals.map((goal: Goal, index: number) => (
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
            )}
        </Container>
    );
};

export default History;
