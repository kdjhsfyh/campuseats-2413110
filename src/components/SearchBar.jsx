function SearchBar({
  searchTerm,
  onSearchChange,
  onSearchSubmit,
  recentSearches = [],
  onSelectSearch,
  inputRef,
}) {
  return (
    <>
      <div className="search-bar">
        <span className="search-icon">Search:</span>

        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="What are you craving today?"
          aria-label="Search menu by name"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onSearchSubmit();
            }
          }}
        />
      </div>

      {recentSearches.length > 0 && (
        <div className="search-history">
          <p className="muted">Recent searches</p>

          {recentSearches.map((term) => (
            <button
              key={term}
              type="button"
              className="btn btn-outline btn-small"
              onClick={() => onSelectSearch(term)}
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export default SearchBar;
