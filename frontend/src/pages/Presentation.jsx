import { useLocation, useNavigate } from "react-router-dom";
import backgroundImage from "../assets/images/backgroundimg.png";
import { useState, useEffect } from "react";
import "./Presentation.css";

function Presentation() {
  const location = useLocation();
  const navigate = useNavigate();

  const chapterVerses = location.state?.chapterVerses;

  const [currentIndex, setCurrentIndex] = useState(
    location.state?.currentIndex || 0
  );

  const verse = chapterVerses?.[currentIndex];

  const [fontSize, setFontSize] = useState(54);
  const [showToolbar, setShowToolbar] = useState(true);

  const increaseFont = () => {
    setFontSize((prev) => prev + 4);
  };

  const decreaseFont = () => {
    if (fontSize > 24) {
      setFontSize((prev) => prev - 4);
    }
  };

  const nextVerse = () => {
    if (currentIndex < chapterVerses.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const previousVerse = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

 useEffect(() => {
  const handleKeyDown = (e) => {
    switch (e.key) {
      case "+":
      case "=":
        setFontSize((prev) => prev + 4);
        break;

      case "-":
        setFontSize((prev) => (prev > 24 ? prev - 4 : prev));
        break;

      case "ArrowRight":
        setCurrentIndex((prev) =>
          prev < chapterVerses.length - 1 ? prev + 1 : prev
        );
        break;

      case "ArrowLeft":
        setCurrentIndex((prev) =>
          prev > 0 ? prev - 1 : prev
        );
        break;

      case "Escape":
        navigate("/");
        break;

      default:
        break;
    }

    if (e.key.toLowerCase() === "f") {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }

    if (e.key.toLowerCase() === "h") {
      setShowToolbar((prev) => !prev);
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [chapterVerses, navigate]);

  if (!verse) {
    return (
      <div className="presentation">
        <h1>No Verse Selected</h1>

        <button onClick={() => navigate("/")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div
  className="presentation"
  style={{
    backgroundImage: `url(${backgroundImage})`,
  }}
>
  <div className="snow">
  {[...Array(60)].map((_, i) => (
    <span
      key={i}
      style={{
        left: `${Math.random()*100}%`,
        width: `${2+Math.random()*6}px`,
        height: `${2+Math.random()*6}px`,
        animationDuration: `${20+Math.random()*18}s`,
        animationDelay: `${Math.random()*12}s`
      }}
    />
  ))}
</div>

      {showToolbar && (
        <div className="toolbar">

          <button onClick={increaseFont}>A+</button>

          <button onClick={decreaseFont}>A-</button>

          <button onClick={toggleFullscreen}>⛶</button>

          <button onClick={previousVerse}>⬅</button>

          <button onClick={nextVerse}>➡</button>

          <button onClick={() => navigate("/")}>
            Exit
          </button>

        </div>
      )}

      <h1 className="reference">
        {verse.book.toUpperCase()} {verse.chapter}:{verse.verse}
      </h1>

      <p
        className="presentation-verse"
        style={{ fontSize: `${fontSize}px` }}
      >
        {verse.text}
      </p>

      <h3 className="translation">
        {verse.translation}
      </h3>

    </div>
  );
}

export default Presentation;