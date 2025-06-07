import AdminNavbar from '../../components/admin/AdminNavbar'
import { Box, Typography } from '@mui/material';

export default function Scraper() {
  return (
    <Box sx={{ display: 'flex' }}>
      <AdminNavbar />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Scraper Page
        </Typography>
        {/* Add your league page content here */}
      </Box>
    </Box>
  );
}
