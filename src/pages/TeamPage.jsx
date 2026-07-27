import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/TeamPage.css';
import '../styles/App.css';

const teamColors = {
  'Arsenal FC':                { primary: '#EF0107', secondary: '#063672', bg: '#fff5f5' },
  'Liverpool FC':              { primary: '#C8102E', secondary: '#00B2A9', bg: '#fff0f0' },
  'Manchester City FC':        { primary: '#6CABDD', secondary: '#1C2C5B', bg: '#f0f7ff' },
  'Manchester United FC':      { primary: '#DA291C', secondary: '#FBE122', bg: '#fff5f5' },
  'Chelsea FC':                { primary: '#034694', secondary: '#DBA111', bg: '#f0f4ff' },
  'Tottenham Hotspur FC':      { primary: '#132257', secondary: '#5e73bd', bg: '#f0f2ff' },  'Newcastle United FC':       { primary: '#241F20', secondary: '#41B6E6', bg: '#f5f5f5' },
  'Aston Villa FC':            { primary: '#95BFE5', secondary: '#670E36', bg: '#f5f0f8' },
  'West Ham United FC':        { primary: '#7A263A', secondary: '#1BB1E7', bg: '#fdf5f7' },
  'Brighton & Hove Albion FC': { primary: '#0057B8', secondary: '#FFCD00', bg: '#f0f6ff' },
  'Brentford FC':              { primary: '#E30613', secondary: '#000000', bg: '#fff5f5' },
  'Fulham FC':                 { primary: '#000000', secondary: '#CC0000', bg: '#f5f5f5' },
  'Crystal Palace FC':         { primary: '#1B458F', secondary: '#C4122E', bg: '#f0f4ff' },
  'Everton FC':                { primary: '#003399', secondary: '#5f83d5', bg: '#f0f1f6' },
  'Wolverhampton Wanderers FC':{ primary: '#FDB913', secondary: '#231F20', bg: '#fffbf0' },
  'AFC Bournemouth':           { primary: '#DA291C', secondary: '#000000', bg: '#fff5f5' },
  'Nottingham Forest FC':      { primary: '#DD0000', secondary: '#f68d8d', bg: '#fff5f5' },
  'Leicester City FC':         { primary: '#003090', secondary: '#FDBE11', bg: '#f0f4ff' },
  'Sunderland AFC':            { primary: '#EB172B', secondary: '#000000', bg: '#fff5f5' },
  'Leeds United FC':           { primary: '#FFCD00', secondary: '#1D428A', bg: '#fffdf0' },
};

const defaultColors = { primary: '#3a7bd5', secondary: '#00b4d8', bg: '#f7fafc' };

function TeamPage({ allMatches }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const headers = { 'X-Auth-Token': process.env.REACT_APP_FOOTBALL_API_KEY };
    // Only 1 API call now — just get the team info
    fetch(`/v4/teams/${id}`, { headers })
      .then(r => r.json())
      .then(data => {
        setTeam(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="loading">Loading team...</div>;

  const teamId = parseInt(id);

  // Filter matches from the data we already have
  const fixtures = allMatches
    .filter(m => m.status === 'SCHEDULED' && (m.homeTeam.id === teamId || m.awayTeam.id === teamId))
    .slice(0, 5);

  const results = allMatches
    .filter(m => m.status === 'FINISHED' && (m.homeTeam.id === teamId || m.awayTeam.id === teamId))
    .slice(-5)
    .reverse();

  const colors = teamColors[team.name] || defaultColors;

  return (
    <div className="app" style={{
      '--primary': colors.primary,
      '--secondary': colors.secondary,
      '--bg': colors.bg,
    }}>
      <div className="team-page">

        <button className="back-btn" onClick={() => navigate('/')}>
          ← Back to Standings
        </button>

        <div className="team-header">
          <img src={team.crest} alt={team.name} />
          <h1>{team.name}</h1>
        </div>

        <p className="section-title">Team Info</p>
        <div className="stats-row">
          <div className="stat-card">
            <div className="value">{team.squad?.length || '—'}</div>
            <div className="label">Squad Size</div>
          </div>
          <div className="stat-card">
            <div className="value">{team.founded || '—'}</div>
            <div className="label">Founded</div>
          </div>
          <div className="stat-card">
            <div className="value">{team.venue || '—'}</div>
            <div className="label">Stadium</div>
          </div>
        </div>

        <p className="section-title">Upcoming Fixtures</p>
        <div className="match-list">
          {fixtures.length === 0 && <p style={{color: '#aaa'}}>No upcoming fixtures found.</p>}
          {fixtures.map(match => (
            <div className="match-card" key={match.id}>
              <div>
                <div className="teams">{match.homeTeam.name} vs {match.awayTeam.name}</div>
                <div className="date">{new Date(match.utcDate).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
              <div className="score">TBD</div>
            </div>
          ))}
        </div>

        <p className="section-title">Recent Results</p>
        <div className="match-list">
          {results.length === 0 && <p style={{color: '#aaa'}}>No recent results found.</p>}
          {results.map(match => (
            <div className="match-card" key={match.id}>
              <div>
                <div className="teams">{match.homeTeam.name} vs {match.awayTeam.name}</div>
                <div className="date">{new Date(match.utcDate).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</div>
              </div>
              <div className="score">
                {match.score.fullTime.home} - {match.score.fullTime.away}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default TeamPage;