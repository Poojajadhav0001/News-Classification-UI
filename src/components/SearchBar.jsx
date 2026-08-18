function SearchBar({ value, onChange }) {
  return (
    <label className="search-field">
      <span>Search by title</span>
      <input
        type="search"
        placeholder="Try Tesla, battery, market, robotics..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default SearchBar;
