import React, {useEffect, useState} from 'react';
import {Container, Button, LinearProgress} from '@mui/material';
import TeamDisplay from '../components/voting/TeamDisplay';
import TeamPlayerTable from '../components/voting/TeamPlayerTable';
import Countdown from "../components/voting/Countdown";
import {PlayerDto, VotingMatchDto} from "../data/VotingMatchDto";

const Voting = () => {
    const [match, setMatch] = useState<VotingMatchDto | null>(null);
    const [selectedPlayer, setSelectedPlayer] = useState<PlayerDto | null>(null);
    const [votedPlayer, setVotedPlayer] = useState<PlayerDto | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchNextMatch = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/match/next');
                if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
                const data: VotingMatchDto = await response.json();
                setMatch(data);

                // Check if the user has already voted
                const voteResponse = await fetch(`http://localhost:8080/api/vote/check?matchId=${data.id}`);
                if (voteResponse.ok) {
                    const votedPlayerId = await voteResponse.json();
                    if (votedPlayerId) {
                        console.log(data);
                        let voted = data.players.find(player => player.id == votedPlayerId) || null;
                        console.log('Voted player:', voted);
                        setSelectedPlayer(voted);
                        setVotedPlayer(voted);
                    }
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching the next match:', error);
            }
        };

        fetchNextMatch();
    }, []);

    if (loading || match == null) {
        return <LinearProgress color="secondary"/>;
    }

    const handlePlayerSelect = (player: PlayerDto | null) => {
        setSelectedPlayer(player);
    };

    const playerVoted = async () => {
        if (selectedPlayer != null) {
            try {
                const response = await fetch(`http://localhost:8080/api/vote?playerId=${selectedPlayer.id}&matchId=${match.id}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (response.ok) {
                    setVotedPlayer(selectedPlayer);
                } else {
                    const errorMessage = await response.text();
                    console.error('Vote not accepted:', errorMessage);
                }
            } catch (error) {
                console.error('Error while voting:', error);
            }
        }
    };


    const removeSelection = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/vote?matchId=${match.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            if (response.ok) {
                setSelectedPlayer(null);
                setVotedPlayer(null);
            }
        } catch (error) {
            console.error('Error while deleting vote:', error);
        }
    };

    const matchDate = new Date(match.matchDate);

    return (
        <Container style={{ marginTop: '16px' }}>
            <TeamDisplay
                homeName={match.homeTeamName}
                homeLogo={match.homeTeamLogoBase64}
                guestName={match.guestTeamName}
                guestLogo={match.guestTeamLogoBase64}
            />
            <div style={{ marginBottom: '16px' }} />
            {votedPlayer == null &&
                <>
                    <TeamPlayerTable
                        homeTeamLogo={match.homeTeamLogoBase64}
                        guestTeamLogo={match.guestTeamLogoBase64}
                        homeTeamName={match.homeTeamName}
                        players={match.players}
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
                        homeTeamLogo={match.homeTeamLogoBase64}
                        guestTeamLogo={match.guestTeamLogoBase64}
                        homeTeamName={match.homeTeamName}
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