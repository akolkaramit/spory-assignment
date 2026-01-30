export const SPORTS_LEAGEUES_API =
  "https://www.thesportsdb.com/api/v1/json/3/all_leagues.php";

export const SEASONS_BADGE_API = (seasonId, leagueId) =>
  `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=${seasonId}&id=${leagueId}`;
