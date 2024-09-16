import React, {useEffect, useState} from 'react';
import {Container, Button} from '@mui/material';
import TeamDisplay from '../components/voting/TeamDisplay';
import TeamPlayerTable from '../components/voting/TeamPlayerTable';
import Countdown from "../components/voting/Countdown";
import {Player, Match, Vote, Team} from "../data/MatchTypes";
import {MatchDTO} from "../data/MatchDTO";

const Voting = () => {
    const [match, setMatch] = useState<MatchDTO | null>(null);
    const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
    const [votedPlayer, setVotedPlayer] = useState<Player | null>(null);

    useEffect(() => {
        console.log('useEffect called');
        const fetchNextMatch = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/matches/next');
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data: MatchDTO = await response.json();
                setMatch(data);
            } catch (error) {
                console.error('Error fetching the next match:', error);
            }
        };

        fetchNextMatch();
    }, []);

    if (!match) {
        return <Container>Loading...</Container>;
    }

    const handlePlayerSelect = (player: Player | null) => {
        setSelectedPlayer(player);
    };

    const playerVoted = () => {
        if (selectedPlayer != null) {
            setVotedPlayer(selectedPlayer);
        }
    };

    const removeSelection = () => {
        setSelectedPlayer(null);
        setVotedPlayer(null);
    };

    const matchDate = new Date(match.matchDate);

    return (
        <Container style={{ marginTop: '16px' }}>
            <TeamDisplay
                homeName={match.homeTeam.name}
                homeLogoUrl={match.homeTeam.club.imageUrl}
                awayName={match.awayTeam.name}
                awayLogoUrl={match.awayTeam.club.imageUrl}
            />
            <div style={{ marginBottom: '16px' }} />
            {votedPlayer == null &&
                <>
                    <TeamPlayerTable
                        teamALogo={match.homeTeam.club.imageUrl}
                        teamBLogo={match.awayTeam.club.imageUrl}
                        players={match.players} // Adjust based on your actual data structure
                        onPlayerSelect={handlePlayerSelect}
                        selectedPlayer={selectedPlayer}
                        enableSelection={true}
                    />
                    <div style={{ marginBottom: '16px' }} />
                    <Countdown targetDate={matchDate} />
                    <div style={{ marginBottom: '16px' }} />
                    <div style={{ textAlign: 'center' }}>
                        <Button
                            color="primary"
                            variant="contained"
                            disabled={selectedPlayer == null}
                            onClick={playerVoted}
                        >
                            Abstimmen
                        </Button>
                    </div>
                </>
            }
            {votedPlayer != null &&
                <>
                    <h4 style={{ textAlign: 'center' }}>Ihre Auswahl:</h4>
                    <TeamPlayerTable
                        teamALogo={match.homeTeam.club.imageUrl}
                        teamBLogo={match.awayTeam.club.imageUrl}
                        players={[votedPlayer]}
                        onPlayerSelect={() => { }}
                        selectedPlayer={selectedPlayer}
                        enableSelection={false}
                    />
                    <div style={{ marginBottom: '16px' }} />
                    <Countdown targetDate={matchDate} />
                    <div style={{ marginBottom: '16px' }} />
                    <div style={{ textAlign: 'center' }}>
                        <Button
                            color="primary"
                            variant="contained"
                            disabled={selectedPlayer == null}
                            onClick={removeSelection}
                        >
                            Auswahl ändern
                        </Button>
                    </div>
                </>
            }
            <div style={{ marginBottom: '16px' }} />
        </Container>
    );
};

export default Voting;