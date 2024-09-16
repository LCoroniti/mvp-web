import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Grid, Card, Typography } from '@mui/material';
import {Match} from "../data/MatchTypes";
import Button from "@mui/material/Button";
import {Link} from "react-router-dom";

const Config = () => {
    const [matches, setMatches] = useState<Match[]>([]); // Use the Match type

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const response = await axios.get<Match[]>('http://localhost:8080/api/matches');
                const sortedMatches = response.data.sort((a, b) => {
                    const dateA = new Date(a.matchDate);
                    const dateB = new Date(b.matchDate);
                    return dateA.getTime() - dateB.getTime();
                });
                setMatches(sortedMatches);
            } catch (error) {
                console.error("Error fetching matches:", error);
            }
        };

        fetchMatches();
    }, []);

    return (
        <Container>
            <Typography variant="h4" gutterBottom style={{ marginBottom: '24px', marginTop: '24px', fontWeight: 'bold', textAlign: 'center' }}>
                Upcoming Matches
            </Typography>

            <Grid container spacing={4}>
                {matches.map((match) => (
                    <Grid item xs={12} sm={6} md={4} key={match.id}>
                        <Card style={{ padding: '24px', margin: '16px', boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)' }}>
                            <Typography variant="h6" gutterBottom>
                                {match.homeTeamId} <span style={{ fontWeight: 'bold' }}>vs</span> {match.awayTeamId}
                            </Typography>
                            <Typography variant="subtitle1" color="textSecondary">
                                Date: {new Date(match.matchDate).toLocaleString()}
                            </Typography>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
                <Button variant="contained" color="primary" size="large" component={Link} to="/createMatch">
                    Create Match
                </Button>
            </div>
        </Container>
    );
};

export default Config;