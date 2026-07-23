import { useState, useEffect} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

import "../Reading.css";
import EbenezerModal from "../../components/EbenezerModal";

import VerseToolbar from "../../components/VerseToolbar";
import useHighlights from "./useHighlights";
import useContinueReading from "./useContinueReading";
import EbenezerPrompt from "../../components/EbenezerPrompt";


function Reading() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [showEbenezerModal, setShowEbenezerModal] = useState(false);
  const [showEbenezerPrompt, setShowEbenezerPrompt] = useState(false);

  const [selectedVerse, setSelectedVerse] = useState(null);
  const [copied, setCopied] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const {
    highlights,
    addHighlight,
  } = useHighlights();
  const { saveContinueReading } = useContinueReading();

  // ==========================
  // SAFETY CHECK
  // ==========================
  if (!state || !state.chapterVerses) {
    return <h2>No Chapter Found</h2>;
  }

  const { chapterVerses } = state;
  const firstVerse = chapterVerses[0];

  // ==========================
  // SELECTED VERSE
  // ==========================
  const selectedVerseData =
    chapterVerses.find(
      (v) => v.verse === selectedVerse
    ) || null;

    useEffect(() => {

  if (selectedVerseData) {

    saveContinueReading(selectedVerseData);

  }

}, [selectedVerseData]);
  // ==========================
  // FAVORITE CHECK
  // ==========================
  const isFavorited =
    selectedVerseData &&
    favorites.some(
      (f) => f.verse === selectedVerse
    );

  // ==========================
  // FAVORITE
  // ==========================
  const handleFavorite = async () => {
    if (!selectedVerseData) return;

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/favorites",
        {
          book: selectedVerseData.book,
          chapter: selectedVerseData.chapter,
          verse: selectedVerseData.verse,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFavorites((prev) => [
        ...prev,
        selectedVerseData,
      ]);

      alert(res.data.message);

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.message ||
          "Unable to add favorite."
      );

    }
  };

  // ==========================
  // HIGHLIGHT
  // ==========================
  const handleHighlight = async (
    verseNumber,
    color
  ) => {

    if (!selectedVerseData) return;

    try {

      await addHighlight(
        {
          ...selectedVerseData,
          verse: verseNumber,
        },
        color
      );
      setShowEbenezerPrompt(true);

    } catch (err) {

      console.log(err);

      alert("Unable to save highlight.");

    }
  };

  // ==========================
  // PRESENTATION
  // ==========================
  const openPresentation = () => {
    if (!selectedVerse) return;

    const currentIndex =
      chapterVerses.findIndex(
        (verse) =>
          verse.verse === selectedVerse
      );

    navigate("/presentation", {
      state: {
        chapterVerses,
        currentIndex,
      },
    });
  };

  // ==========================
  // COPY
  // ==========================
  const copyVerse = async () => {
    if (!selectedVerseData) return;

    const text = `${selectedVerseData.book} ${selectedVerseData.chapter}:${selectedVerseData.verse}

"${selectedVerseData.text}"`;

    try {

      await navigator.clipboard.writeText(text);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {

      alert("Unable to copy verse.");

      console.error(error);

    }
  };

  return (
    <div className="reading-page">

      {/* HEADER */}
      <div className="reading-header">

        <h1>
          {firstVerse.book.toUpperCase()}
        </h1>

        <h2>
          Chapter {firstVerse.chapter}
        </h2>

        <p>
          ⏱{" "}
          {Math.ceil(
            chapterVerses.length / 10
          )}{" "}
          min • {chapterVerses.length} verses
        </p>

      </div>

      {/* VERSES */}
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
                highlights[verse.verse] ||
                "transparent",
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

      {/* TOOLBAR */}
<VerseToolbar
  selectedVerse={selectedVerse}
  onPresent={openPresentation}
  onCopy={copyVerse}
  onFavorite={handleFavorite}
  onHighlight={handleHighlight}
  isFavorited={isFavorited}
/>

{selectedVerseData && (
  <div style={{ textAlign: "center", marginTop: "15px" }}>
    <button
      className="ebenezer-btn"
      onClick={() => setShowEbenezerModal(true)}
    >
      🪨 Create Ebenezer
    </button>
  </div>
)}

      {/* COPY TOAST */}
{copied && (
  <div className="copy-toast">
    ✅ Verse Copied
  </div>
)}

<EbenezerModal
  isOpen={showEbenezerModal}
  onClose={() => setShowEbenezerModal(false)}
  verse={selectedVerseData}
  onSuccess={() => {}}
/>
<EbenezerPrompt
  visible={showEbenezerPrompt}
  onCreate={() => {
    setShowEbenezerPrompt(false);
    setShowEbenezerModal(true);
  }}
  onLater={() => {
    setShowEbenezerPrompt(false);
  }}
/>

</div>
);
}

export default Reading;
