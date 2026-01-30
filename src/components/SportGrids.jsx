const SportGrids = ({ leaguesLoading, leagues, onLeagueClick }) => {
  if (leaguesLoading) {
    return <div className="leagueLoading">Loading leagues...</div>;
  }

  return (
    <div className="leagueWrapper">
      {leagues.map((league) => (
        <div
          key={league.idLeague}
          onClick={() => onLeagueClick(league.idLeague)}
          className="league"
        >
          <h3>{league.strLeague}</h3>
          <p>{league.strSport}</p>
          <p>{league.strLeagueAlternate}</p>
        </div>
      ))}
    </div>
  );
};

export default SportGrids;
