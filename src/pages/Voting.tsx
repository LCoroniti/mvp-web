import React from 'react';
import { Container, Typography, Grid, Paper, Button } from '@mui/material';
import teamAIcon from '../assets/logo.webp';
import teamBIcon from '../assets/rnl.png';
import TeamDisplay from '../components/voting/TeamDisplay';
import TeamPlayerTable from '../components/voting/TeamPlayerTable';

const teams = [
    { id: 'teamA', name: 'Team A', logo: teamAIcon },
    { id: 'teamB', name: 'Team B', logo: teamBIcon }
];

const players = [
    { id: 'player1', name: 'Max Müller', teamId: 'teamA' },
    { id: 'player2', name: 'Anna Schmidt', teamId: 'teamA' },
    { id: 'player3', name: 'Lukas Becker', teamId: 'teamA' },
    { id: 'player4', name: 'Laura Weber', teamId: 'teamA' },
    { id: 'player5', name: 'Felix Braun', teamId: 'teamA' },
    { id: 'player6', name: 'Marie Hoffmann', teamId: 'teamA' },
    { id: 'player7', name: 'Jan Meyer', teamId: 'teamA' },
    { id: 'player8', name: 'Sophie Klein', teamId: 'teamA' },
    { id: 'player9', name: 'Paul Fischer', teamId: 'teamA' },
    { id: 'player10', name: 'Lisa Schneider', teamId: 'teamA' },
    
    { id: 'player11', name: 'Tom Schulz', teamId: 'teamB' },
    { id: 'player12', name: 'Clara Zimmermann', teamId: 'teamB' },
    { id: 'player13', name: 'Noah Lang', teamId: 'teamB' },
    { id: 'player14', name: 'Emma Wagner', teamId: 'teamB' },
    { id: 'player15', name: 'Jonas König', teamId: 'teamB' },
    { id: 'player16', name: 'Hannah Petersen', teamId: 'teamB' },
    { id: 'player17', name: 'Leon Richter', teamId: 'teamB' },
    { id: 'player18', name: 'Mia Koch', teamId: 'teamB' },
    { id: 'player19', name: 'Ben Schmidt', teamId: 'teamB' },
    { id: 'player20', name: 'Zoe Hoffmann', teamId: 'teamB' }
  ];
  

const Voting = () => {
    return (
        <Container style={{ marginTop: '16px' }}>
            <TeamDisplay
                teamAName="TRT"
                teamALogo={teamAIcon}
                teamBName="RHN"
                teamBLogo={teamBIcon}
            />
            <div style={{ marginBottom: '16px' }} />
            <TeamPlayerTable
                teamALogo={teamAIcon}
                teamBLogo={teamBIcon}
                players={players}
            />
            <div style={{ marginBottom: '16px' }} />
            <div style={{ textAlign: 'center' }}>
                <Button color="primary" variant="contained">
                    Abstimmen
                </Button>
            </div>
            <div style={{ marginBottom: '16px' }} />
        </Container>
    );
};

export default Voting;
