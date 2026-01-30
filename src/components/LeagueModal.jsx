const LeagueModal = ({ selectedLeague, leagueLoading, onCloseModal }) => {
  return (
    <div className="modalOverlay" onClick={onCloseModal}>
      <div className="modalContent">
        <>{leagueLoading ? <p>Loading...</p> : null}</>
        {!leagueLoading && selectedLeague && (
          <img
            className="modalImage"
            src={selectedLeague}
            alt="Selected League Badge"
          />
        )}
      </div>
    </div>
  );
};

export default LeagueModal;
