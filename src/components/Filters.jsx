const Filters = ({ searchTerm, setSearchTerm, sport, setSport, sportList }) => {
  return (
    <div className="filterBar">
      <input
        className="filterInput"
        type="text"
        placeholder="Search leagues..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
        className="filterDropdown"
        value={sport}
        onChange={(e) => setSport(e.target.value)}
      >
        {sportList.map((sportName) => (
          <option key={sportName} value={sportName}>
            {sportName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filters;
