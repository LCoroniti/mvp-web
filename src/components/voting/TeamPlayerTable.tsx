import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography } from '@mui/material';

interface Player {
  id: string;
  name: string;
  teamId: string;
}

interface TeamPlayerTableProps {
  teamALogo: string;
  teamBLogo: string;
  players: Player[];
}

const TeamPlayerTable: React.FC<TeamPlayerTableProps> = ({ teamALogo, teamBLogo, players }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell align="center" style={{ width: 'auto' }}>Team</TableCell>
            <TableCell align="left" style={{ width: '100%' }}>Name</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {players.map((player) => (
            <TableRow key={player.id}>
              <TableCell align="center" style={{ width: 'auto' }}>
                <img
                  src={player.teamId === 'teamA' ? teamALogo : teamBLogo}
                  alt={player.teamId}
                  style={{ width: '28px', height: '28px' }}
                />
              </TableCell>
              <TableCell align="left" style={{ width: '100%' }}>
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
