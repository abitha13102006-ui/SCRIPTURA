import "./Reading.css";

function VerseList({
  chapterVerses,
  selectedVerse,
  setSelectedVerse,
  highlights,
}) {
  return (
    <div className="chapter-content">
      {chapterVerses.map((verse) => (
        <p
          key={verse.verse}
          className={
            selectedVerse === verse.verse
              ? "verse active"
              : "verse"
          }
          style={{
            backgroundColor:
              highlights[verse.verse] || "transparent",
          }}
          onClick={() =>
            setSelectedVerse(verse.verse)
          }
        >
          <span className="verse-number">
            {verse.verse}
          </span>

          {verse.text}
        </p>
      ))}
    </div>
  );
}

export default VerseList;