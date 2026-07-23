import "./Reading.css";

function ReadingHeader({ firstVerse, chapterVerses }) {
  return (
    <div className="reading-header">
      <h1>{firstVerse.book.toUpperCase()}</h1>

      <h2>Chapter {firstVerse.chapter}</h2>

      <p>
        ⏱ {Math.ceil(chapterVerses.length / 10)} min •{" "}
        {chapterVerses.length} verses
      </p>
    </div>
  );
}

export default ReadingHeader;