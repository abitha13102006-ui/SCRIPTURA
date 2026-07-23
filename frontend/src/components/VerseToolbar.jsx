import { useState } from "react";
import "./VerseToolbar.css";

function VerseToolbar({
  onPresent,
  onCopy,
  onFavorite,
  onHighlight,
  selectedVerse,
  isFavorited,
}) {

  const [showPalette, setShowPalette] = useState(false);

  const chooseColor = (color) => {
    onHighlight(selectedVerse, color);
    setShowPalette(false);
  };

  return (
    <div className="verse-toolbar">

      <button onClick={onFavorite}>
        {isFavorited ? "⭐" : "☆"}
      </button>

      <button
        onClick={() =>
          setShowPalette(!showPalette)
        }
      >
        🖍
      </button>

      <button onClick={onCopy}>
        📋
      </button>

      <button onClick={onPresent}>
        🎥
      </button>

      {showPalette && (
        <div className="highlight-palette">

          <span
            className="yellow"
            onClick={() => chooseColor("#fff59d")}
          ></span>

          <span
            className="green"
            onClick={() => chooseColor("#b9f6ca")}
          ></span>

          <span
            className="blue"
            onClick={() => chooseColor("#bbdefb")}
          ></span>

          <span
            className="pink"
            onClick={() => chooseColor("#f8bbd0")}
          ></span>

          <span
            className="purple"
            onClick={() => chooseColor("#d1c4e9")}
          ></span>

        </div>
      )}

    </div>
  );
}

export default VerseToolbar;