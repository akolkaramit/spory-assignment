import { useState, useEffect, useDeferredValue, useMemo } from "react";
import "./App.css";
import { fetchWithCache } from "./utils/utils";
import { SPORTS_LEAGEUES_API, SEASONS_BADGE_API } from "./utils/constant";
import Filters from "./components/Filters";
import LeagueModal from "./components/LeagueModal";
import SportGrids from "./components/SportGrids";

function App() {
  const [leagues, setLeagues] = useState([]);
  const [leaguesLoading, setLeaguesLoading] = useState(false);
  const [leaguesError, setLeaguesError] = useState(null);

  const [sport, setSport] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const defferedSearch = useDeferredValue(searchTerm);
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [selectedLeagueError, setSelectedLeagueError] = useState(null);
  const [leagueLoading, setLeagueLoading] = useState(false);

  const sportList = useMemo(() => {
    if (leagues.length === 0) return [];
    const sportsSet = new Set(leagues.map((league) => league.strSport));
    return ["All", ...sportsSet];
  }, [leagues]);

  useEffect(() => {
    const fetchLeagues = async () => {
      setLeaguesLoading(true);
      setLeaguesError(null);
      try {
        const data = await fetchWithCache(SPORTS_LEAGEUES_API);
        setLeagues(data?.leagues || []);
      } catch (error) {
        console.error("Error fetching leagues:", error);
        setLeaguesError("Something went wrong while fetching leagues.");
      } finally {
        setLeaguesLoading(false);
      }
    };
    fetchLeagues();
  }, []);

  const onLeagueClick = async (leagueId) => {
    setLeagueLoading(true);
    setSelectedLeagueError(null);
    const leagueDetails = await fetchWithCache(SEASONS_BADGE_API(1, leagueId));
    if (leagueDetails?.seasons && leagueDetails.seasons.length > 0) {
      if (leagueDetails.seasons[0].strBadge) {
        setSelectedLeague(leagueDetails.seasons[0].strBadge);
      } else {
        setSelectedLeagueError("Badge not available for this league.");
      }
    } else {
      setSelectedLeagueError("League details not found.");
    }
    setLeagueLoading(false);
  };

  const filteredLeagues = useMemo(() => {
    return leagues.filter((league) => {
      const matchesSport =
        sport === "All" ||
        league.strSport.toLowerCase() === sport.toLowerCase();
      const matchesSearch =
        league.strLeague.toLowerCase().includes(defferedSearch.toLowerCase()) ||
        league.strLeagueAlternate
          .toLowerCase()
          .includes(defferedSearch.toLowerCase());
      return matchesSport && matchesSearch;
    });
  }, [leagues, defferedSearch, sport]);

  const onCloseModal = () => {
    setSelectedLeague(null);
  };

  return (
    <div>
      <h1 className="appHeading">Sports Leagues</h1>
      <main>
        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          sport={sport}
          setSport={setSport}
          sportList={sportList}
        />
        {selectedLeagueError && (
          <div className="errorMessage">{selectedLeagueError}</div>
        )}

        <SportGrids
          leaguesLoading={leaguesLoading}
          leagues={filteredLeagues}
          onLeagueClick={onLeagueClick}
        />

        {leaguesError && <div className="errorMessage">{leaguesError}</div>}
        {(selectedLeague || leagueLoading) && (
          <LeagueModal
            onCloseModal={onCloseModal}
            selectedLeague={selectedLeague}
            leagueLoading={leagueLoading}
          />
        )}
      </main>
    </div>
  );
}

export default App;
