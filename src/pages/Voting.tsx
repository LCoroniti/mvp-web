import React, {useState} from 'react';
import {Container, Button} from '@mui/material';
import teamAIcon from '../assets/logo.webp';
import teamBIcon from '../assets/rnl.png';
import TeamDisplay from '../components/voting/TeamDisplay';
import TeamPlayerTable from '../components/voting/TeamPlayerTable';
import {Player} from "../data/VotingType";
import Countdown from "../components/voting/Countdown";

const teams = [
    {id: 'teamA', name: 'Team A', logo: teamAIcon},
    {id: 'teamB', name: 'Team B', logo: teamBIcon}
];

const players = [
    {id: 'player1', name: 'Max Müller', teamId: 'teamA'},
    {id: 'player2', name: 'Anna Schmidt', teamId: 'teamA'},
    {id: 'player3', name: 'Lukas Becker', teamId: 'teamA'},
    {id: 'player4', name: 'Laura Weber', teamId: 'teamA'},
    {id: 'player5', name: 'Felix Braun', teamId: 'teamA'},
    {id: 'player6', name: 'Marie Hoffmann', teamId: 'teamA'},
    {id: 'player7', name: 'Jan Meyer', teamId: 'teamA'},
    {id: 'player8', name: 'Sophie Klein', teamId: 'teamA'},
    {id: 'player9', name: 'Paul Fischer', teamId: 'teamA'},
    {id: 'player10', name: 'Lisa Schneider', teamId: 'teamA'},

    {id: 'player11', name: 'Tom Schulz', teamId: 'teamB'},
    {id: 'player12', name: 'Clara Zimmermann', teamId: 'teamB'},
    {id: 'player13', name: 'Noah Lang', teamId: 'teamB'},
    {id: 'player14', name: 'Emma Wagner', teamId: 'teamB'},
    {id: 'player15', name: 'Jonas König', teamId: 'teamB'},
    {id: 'player16', name: 'Hannah Petersen', teamId: 'teamB'},
    {id: 'player17', name: 'Leon Richter', teamId: 'teamB'},
    {id: 'player18', name: 'Mia Koch', teamId: 'teamB'},
    {id: 'player19', name: 'Ben Schmidt', teamId: 'teamB'},
    {id: 'player20', name: 'Zoe Hoffmann', teamId: 'teamB'}
];


const Voting = () => {
    const date = new Date('2024-07-29T22:00:00');
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
    const [votedPlayer, setVotedPlayer] = useState<Player | null>(null);

    const handlePlayerSelect = (player: Player | null) => {
        setSelectedPlayer(player);
    };

    const playerVoted = () => {
        if (selectedPlayer != null) {
            setVotedPlayer(selectedPlayer);
        }
    }

    const removeSelection = () => {
        setSelectedPlayer(null);
        setVotedPlayer(null);
    }

    return (
        <Container style={{marginTop: '16px'}}>
            <TeamDisplay
                teamAName="TRT"
                teamALogo={teamAIcon}
                teamBName="RHN"
                teamBLogo={teamBIcon}
            />
            <div style={{marginBottom: '16px'}}/>
            {votedPlayer == null &&
            <>
                <TeamPlayerTable
                    teamALogo={teamAIcon}
                    teamBLogo={teamBIcon}
                    players={players}
                    onPlayerSelect={handlePlayerSelect}
                    selectedPlayer={selectedPlayer}
                    enableSelection={true}
                />
                <div style={{marginBottom: '16px'}}/>
                <Countdown targetDate={date}/>
                <div style={{marginBottom: '16px'}}/>
                <div style={{textAlign: 'center'}}>
                    <Button color="primary" variant="contained" disabled={selectedPlayer == null} onClick={playerVoted}>
                        Abstimmen
                    </Button>
                </div>
            </>
            }
            {votedPlayer != null &&
                <>
                    <h4 style={{textAlign: 'center'}}>Ihre Auswahl:</h4>
                    <TeamPlayerTable
                        teamALogo={teamAIcon}
                        teamBLogo={teamBIcon}
                        players={[votedPlayer]}
                        onPlayerSelect={() => {}}
                        selectedPlayer={selectedPlayer}
                        enableSelection={false}
                    />
                    <div style={{marginBottom: '16px'}}/>
                    <Countdown targetDate={date}/>
                    <div style={{marginBottom: '16px'}}/>
                    <div style={{textAlign: 'center'}}>
                        <Button color="primary" variant="contained" disabled={selectedPlayer == null} onClick={removeSelection}>
                            Auswahl ändern
                        </Button>
                    </div>
                </>
            }
            <div style={{marginBottom: '16px'}}/>
        </Container>
    );
};

export default Voting;
