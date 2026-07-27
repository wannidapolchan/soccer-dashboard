import { useNavigate } from 'react-router-dom';

function StandingsTable({ standings }) {
  const navigate = useNavigate();

  return (
    <table className="standings-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Club</th>
          <th>MP</th>
          <th>W</th>
          <th>D</th>
          <th>L</th>
          <th>GF</th>
          <th>GA</th>
          <th>GD</th>
          <th>Pts</th>
        </tr>
      </thead>
      <tbody>
        {standings.map((row) => (
          // clicking a row navigates to that team's page
          <tr key={row.team.id} onClick={() => navigate(`/team/${row.team.id}`)}>
            <td>{row.position}</td>
            <td className="team-name">
              <img src={row.team.crest} alt={row.team.name} width="20" />
              {row.team.name}
            </td>
            <td>{row.playedGames}</td>
            <td>{row.won}</td>
            <td>{row.draw}</td>
            <td>{row.lost}</td>
            <td>{row.goalsFor}</td>
            <td>{row.goalsAgainst}</td>
            <td>{row.goalDifference}</td>
            <td><strong>{row.points}</strong></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StandingsTable;