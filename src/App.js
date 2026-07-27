import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import StandingsTable from './components/StandingsTable';
import TeamPage from './pages/TeamPage';
import './styles/App.css';

function App() {
  const [standings, setStandings] = useState([]);
  const [allMatches, setAllMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const headers = { 'X-Auth-Token': process.env.REACT_APP_FOOTBALL_API_KEY };

    Promise.all([
      fetch('/v4/competitions/PL/standings', { headers }).then(r => r.json()),
      fetch('/v4/competitions/PL/matches?season=2025', { headers }).then(r => r.json()),
      fetch('/v4/competitions/PL/matches?season=2026', { headers }).then(r => r.json()),
    ]).then(([standingsData, lastSeasonData, nextSeasonData]) => {
      setStandings(standingsData.standings[0].table);
      const combined = [
        ...(lastSeasonData.matches || []),
        ...(nextSeasonData.matches || []),
      ];
      setAllMatches(combined);
      setLoading(false);
    }).catch(err => {
      setError('Failed to load data.');
      setLoading(false);
    });

  }, []); // <-- useEffect closes HERE

  // These are outside useEffect
  if (loading) return <div className="loading">Loading standings...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <Routes>
      <Route path="/" element={
        <div className="app">
          <h1>Premier League Standings</h1>
          <p className="subtitle">2025 / 2026 Season</p>
          <StandingsTable standings={standings} />
        </div>
      } />
      <Route path="/team/:id" element={<TeamPage allMatches={allMatches} />} />
    </Routes>
  );
}

export default App;