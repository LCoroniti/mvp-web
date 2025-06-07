import { Drawer, List, ListItem, ListItemButton, ListItemText, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.webp';

export default function AdminNavbar() {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 160,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 160,
          boxSizing: 'border-box',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '64px',
          p: 2,
        }}
      >
        <Link to="/">
          <img src={logo} alt="logo" style={{ width: '60px', height: '60px' }} />
        </Link>
      </Box>

      <List>
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/admin/leagues">
            <ListItemText primary="Ligen" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton component={Link} to="/admin/scraper">
            <ListItemText primary="Scraper" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
