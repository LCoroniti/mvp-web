import React from 'react';
import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography} from '@mui/material';
import {Player} from "../../data/MatchTypes";

interface TeamPlayerTableProps {
    teamALogo: string;
    teamBLogo: string;
    players: Player[];
    onPlayerSelect: (player: Player | null) => void;
    selectedPlayer: Player | null;
    enableSelection: boolean;
}

const TeamPlayerTable: React.FC<TeamPlayerTableProps> = ({
                                                             teamALogo,
                                                             teamBLogo,
                                                             players,
                                                             onPlayerSelect,
                                                             selectedPlayer,
                                                             enableSelection
                                                         }) => {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell align="center" style={{width: 'auto'}}>Team</TableCell>
                        <TableCell align="left" style={{width: '100%'}}>Name</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {players.map((player) => (
                        <TableRow key={player.id} onClick={() => {
                            if (selectedPlayer != null && player.id == selectedPlayer.id) {
                                onPlayerSelect(null);
                            } else {
                                onPlayerSelect(player)
                            }
                        }}
                                  style={enableSelection && selectedPlayer != null && selectedPlayer.id == player.id ? {backgroundColor: 'rgba(91, 152, 102, 0.3)'} : {}}>
                            <TableCell align="center" style={{width: 'auto'}}>
                                <img
                                    src={player.teamId === 'teamA' ? teamALogo : teamBLogo}
                                    alt={player.teamId}
                                    style={{width: '28px', height: '28px'}}
                                />
                            </TableCell>
                            <TableCell align="left" style={{width: '100%'}}>
                                <Typography variant="body2">
                                    {player.name}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default TeamPlayerTable;
