function SearchInput({ query, onQueryChange }) {
  return (
    <input
      type="text"
      className="p-2 border border-gray-300 rounded w-full"
      value={query}
      onChange={(e) => onQueryChange(e.target.value)}
      placeholder="Cari anime..."
    />
  );
}

export default SearchInput;
