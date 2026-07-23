import "./SearchResults.css";

function SearchResults({ results, onOpenVerse }) {
  if (!results || results.length === 0) return null;

  return (
    <div className="search-results">

      <h2>Search Results</h2>

      {results.map((verse) => (
        <div
          key={verse._id}
          className="search-card"
          onClick={() => onOpenVerse(verse)}
        >

          <h3>
            {verse.book.toUpperCase()} {verse.chapter}:{verse.verse}
          </h3>

          <p>{verse.text}</p>

          <small>{verse.translation}</small>

        </div>
      ))}

    </div>
  );
}

export default SearchResults;