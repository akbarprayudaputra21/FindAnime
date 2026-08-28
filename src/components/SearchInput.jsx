function SearchInput({ query, onQueryChange }) {
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="Cari anime..."
    />
  );
}

export default SearchInput;
