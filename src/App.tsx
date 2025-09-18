import {BrowserRouter, Routes, Route, useLocation} from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Voting from './pages/voting/Voting';
import History from './pages/History';
import UpcomingMatches from './pages/voting/UpcomingMatches';
import Leagues from './pages/admin/Leagues';
import Scraper from './pages/admin/Scraper';
import CookieConsent from "./components/CookieConsent";

function AppContent() {
    const location = useLocation();

    const showNavbar =
        location.pathname === '/' ||
        location.pathname === '/history' ||
        location.pathname.startsWith('/vote/');

    return (
        <>
            {showNavbar && <Navbar/>}
            <Routes>
                <Route path="/" element={<UpcomingMatches/>}/>
                <Route path="/vote/:matchId" element={<Voting/>}/>
                <Route path="/history" element={<History/>}/>
                <Route path="/admin/leagues" element={<Leagues/>}/>
                <Route path="/admin/scraper" element={<Scraper/>}/>
            </Routes>

            <CookieConsent/>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent/>
        </BrowserRouter>
    );
}

export default App;
