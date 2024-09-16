import React, { useState, useEffect } from 'react';
import { Container, FormControl, InputLabel, MenuItem, Select, Button, Grid } from '@mui/material';
import axios from 'axios';
import {Team} from "../data/MatchTypes";

const CreateMatch = () => {
    const [teams, setTeams] = useState<Team[]>([]);
    const [gender, setGender] = useState<string>('');
    const [filteredTeams, setFilteredTeams] = useState<Team[]>([]);
    const [homeTeam, setHomeTeam] = useState<string>('');
    const [guestTeam, setGuestTeam] = useState<string>('');

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const response = await axios.get<Team[]>('http://localhost:8080/api/teams');
                setTeams(response.data);
            } catch (error) {
                console.error("Error fetching teams:", error);
            }
        };

        fetchTeams();
    }, []);

    useEffect(() => {
        if (gender) {
            const filtered = teams.filter(team => team.gender === gender);
            setFilteredTeams(filtered);
        } else {
            setFilteredTeams([]);
        }
    }, [gender, teams]);

    const handleSubmit = () => {
        console.log(`Creating match between ${homeTeam} and ${guestTeam} for gender ${gender}`);
    };

    return (
        <Container style={{ marginTop: '16px', maxWidth: '500px' }}>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <FormControl fullWidth>
                        <InputLabel id="gender-select-label">Geschlecht</InputLabel>
                        <Select
                            labelId="gender-select-label"
                            value={gender}
                            onChange={(e) => setGender(e.target.value as string)}
                            size="small"
                        >
                            <MenuItem value="male">Männlich</MenuItem>
                            <MenuItem value="female">Weiblich</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                        <InputLabel id="home-team-select-label">Heimteam</InputLabel>
                        <Select
                            labelId="home-team-select-label"
                            value={homeTeam}
                            onChange={(e) => setHomeTeam(e.target.value as string)}
                            disabled={!gender}
                            size="small"
                        >
                            {filteredTeams.map((team) => (
                                <MenuItem key={team.id} value={team.id}>
                                    {team.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                        <InputLabel id="guest-team-select-label">Gastteam</InputLabel>
                        <Select
                            labelId="guest-team-select-label"
                            value={guestTeam}
                            onChange={(e) => setGuestTeam(e.target.value as string)}
                            disabled={!gender}
                            size="small"
                        >
                            {filteredTeams.map((team) => (
                                <MenuItem key={team.id} value={team.id}>
                                    {team.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid item xs={12} style={{ marginTop: '16px', textAlign: 'center' }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={handleSubmit}
                        disabled={!homeTeam || !guestTeam}
                        style={{ fontSize: '14px', padding: '8px 16px' }}
                    >
                        Spiel erstellen
                    </Button>
                </Grid>
            </Grid>
        </Container>
    );
};

export default CreateMatch;