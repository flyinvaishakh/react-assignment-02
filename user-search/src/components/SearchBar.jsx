function SearchBar({ query, setQuery }) {
  return (
    <input
      type="text"
      placeholder="Search user..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{ padding: "8px", width: "250px" }}
    />
  );
}

export default SearchBar;
