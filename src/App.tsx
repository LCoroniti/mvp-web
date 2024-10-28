import { BrowserRouter as BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Voting from './pages/voting/Voting';
import History from './pages/History';
import UpcomingMatches from './pages/voting/UpcomingMatches';

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="" element={<UpcomingMatches />} />
        <Route path="/vote/:matchId" element={<Voting />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
