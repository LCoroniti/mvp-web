import React, {useState} from 'react';
import {
    Container,
    Grid,
} from '@mui/material';
import SelectCategory from "../components/history/SelectCategory";
import MatchResult from "../components/history/MatchResult";
import MatchDetails from "../components/history/MatchDetails";

export interface Goal {
    scorer: string;
    number: number;
}

export interface Match {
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
        category: 'Damen',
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
        category: 'Herren',
    },
];

const History = () => {
    const categories = ["Alle Mannschaften", "Damen", "Herren"];
    const [selectedCategory, setSelectedCategory] = useState<string>('Alle Mannschaften');
    const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
    const handleClose = () => {
        setSelectedMatch(null);
    };
    const filteredMatches = selectedCategory === 'Alle Mannschaften'
        ? matches
        : matches.filter(match => match.category === selectedCategory);

    return (
        <Container style={{ marginTop: '16px' }}>
            <SelectCategory categories={categories}
                            selectedIndex={categories.indexOf(selectedCategory)}
                            onCategoryChange={(category) => setSelectedCategory(categories[category])} />
            <Grid container spacing={3}>
                {filteredMatches.map((match) => (
                    <Grid item xs={12} key={match.id}>
                        <MatchResult match={match} onMatchSelect={() => setSelectedMatch(match)} />
                    </Grid>
                ))}
            </Grid>

            {selectedMatch && (
                <MatchDetails match={selectedMatch} handleClose={handleClose} />
            )}
        </Container>
    );
};

export default History;
