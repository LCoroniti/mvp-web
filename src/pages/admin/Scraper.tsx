import AdminNavbar from '../../components/admin/AdminNavbar'
import {Box, Typography} from '@mui/material';
import ScheduledTaskList from "../../components/admin/scraper/ScheduledTaskList";

export default function Scraper() {
    return (
        <Box sx={{display: 'flex'}}>
            <AdminNavbar/>
            <Box component="main" sx={{flexGrow: 1, p: 3}}>
                <ScheduledTaskList/>
            </Box>
        </Box>
    );
}
