import {useEffect, useState} from 'react';
import { MatchDto } from '../../data/MatchDto';
import LinearProgress from '@mui/material/LinearProgress';
import { Container } from '@mui/material';
import MatchDisplay from '../../components/MatchDisplay';
import MatchesByDay from '../../components/voting/MatchesByDate';

const UpcomingMatches = () => {
    const [upcomingMatches, setUpcomingMatches] = useState<MatchDto[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchUpcomingMatches = async () => {
            setLoading(true);
            try {
                const response = await fetch('http://localhost:8080/api/match/week');
                if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
                const jsonResponseBody = await response.text();
                if (!jsonResponseBody) {
                    setLoading(false);
                    setUpcomingMatches(null);
                } else {
                    const data: MatchDto[] = JSON.parse(jsonResponseBody);
                    setUpcomingMatches(data);
                }
            } catch (error) {
                console.error('Error fetching upcoming matches:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUpcomingMatches();
    }, []);

    if (loading) {
        return <LinearProgress color="secondary"/>;
    } else if (upcomingMatches == null || upcomingMatches.length === 0) {
        return <div>Keine Spiele am kommenden Wochenende</div>
    }
    return (
        <div>
            <MatchesByDay matches={upcomingMatches}/>
        </div>
    );
};

export default UpcomingMatches;