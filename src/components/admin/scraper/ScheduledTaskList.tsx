import React, {useEffect, useState} from 'react';
import axios from 'axios';
import {
    Box, Typography, Table, TableHead, TableRow, TableCell, TableBody,
    Paper, CircularProgress
} from '@mui/material';
import {ScheduledTaskDto} from "../../../data/ScheduledTaskDto";
import API_BASE_URL from '../../../config/api';

export default function ScheduledTaskList() {
    const [tasks, setTasks] = useState<ScheduledTaskDto[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        axios.get(`${API_BASE_URL}/api/scheduler`)
            .then(response => setTasks(response.data))
            .catch(error => console.error('Error fetching scheduled tasks:', error))
            .finally(() => setLoading(false));
    }, []);

    // Separate ungrouped and grouped tasks
    const ungroupedTasks = tasks.filter(task => !task.matchId);
    const groupedTasks = tasks
        .filter(task => task.matchId)
        .reduce((acc, task) => {
            if (!acc[task.matchId!]) {
                acc[task.matchId!] = {
                    matchInfo: {
                        homeTeam: task.homeTeam!,
                        guestTeam: task.guestTeam!,
                        matchDateTime: task.matchDateTime!,
                    },
                    tasks: [],
                };
            }
            acc[task.matchId!].tasks.push(task);
            return acc;
        }, {} as Record<string, {
            matchInfo: { homeTeam: string; guestTeam: string; matchDateTime: string },
            tasks: ScheduledTaskDto[]
        }>);
    Object.values(groupedTasks).forEach(group => {
        group.tasks.sort((a, b) => new Date(a.executionTime).getTime() - new Date(b.executionTime).getTime());
    });
    const groupedTasksArray = Object.entries(groupedTasks)
        .map(([matchId, group]) => ({
            matchId,
            ...group,
        }))
        .sort((a, b) =>
            new Date(a.matchInfo.matchDateTime).getTime() - new Date(b.matchInfo.matchDateTime).getTime()
        );

    if (loading) {
        return (
            <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh'}}>
                <CircularProgress/>
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h3" gutterBottom>General Tasks</Typography>
            {ungroupedTasks.length > 0 ? (
                <Paper sx={{mb: 4}}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell style={{whiteSpace: 'nowrap', width: '1%'}}>Name</TableCell>
                                <TableCell>Execution Datetime</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {ungroupedTasks.map(task => (
                                <TableRow key={task.id}>
                                    <TableCell style={{whiteSpace: 'nowrap', width: '1%'}}>{task.taskName}</TableCell>
                                    <TableCell>{new Date(task.executionTime).toLocaleString('de-DE')}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </Paper>
            ) : (
                <Typography variant="body2">No ungrouped tasks.</Typography>
            )}

            <Typography variant="h3" gutterBottom>Match Tasks</Typography>
            {groupedTasksArray.map(({ matchId, matchInfo, tasks }) => (
                <Box key={matchId} sx={{mb: 4}}>
                    <Typography variant="h6" gutterBottom>
                        {matchInfo.homeTeam} vs {matchInfo.guestTeam} – {' '}
                        {new Date(matchInfo.matchDateTime).toLocaleString('de-DE')}
                    </Typography>
                    <Paper>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell style={{whiteSpace: 'nowrap', width: '1%'}}>Name</TableCell>
                                    <TableCell>Execution Datetime</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tasks.map(task => (
                                    <TableRow key={task.id}>
                                        <TableCell
                                            style={{whiteSpace: 'nowrap', width: '1%'}}>{task.taskName}</TableCell>
                                        <TableCell>{new Date(task.executionTime).toLocaleString('de-DE')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Paper>
                </Box>
            ))}
        </Box>
    );
}
