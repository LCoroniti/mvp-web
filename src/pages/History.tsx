import React from 'react';
import { Container, Typography } from '@mui/material';

const History = () => {
  return (
    <Container>
      <Typography variant="h4" component="h2" gutterBottom>
        Verlaufsseite
      </Typography>
      <Typography variant="body1">
        Hier sehen Sie den Verlauf der Abstimmungen.
      </Typography>
    </Container>
  );
};

export default History;
