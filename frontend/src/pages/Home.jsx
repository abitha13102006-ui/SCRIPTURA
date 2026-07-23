import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/Navbar";
import WelcomeCard from "../components/WelcomeCard";
import ContinueReadingCard from "../components/ContinueReadingCard";
import SearchResults from "../components/SearchResults";

import useContinueReading from "./Home/useContinueReading";

import "./Home.css";

function Home() {
  const [reference, setReference] = useState("");
  const [verse, setVerse] = useState(null);
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  const { reading } = useContinueReading();

  // ==========================
  // SEARCH
  // ==========================
  const searchVerse = async () => {
    try {
      const input = reference.trim();

      setVerse(null);
      setSearchResults([]);

      const referencePattern =
        /^([1-3]?\s?[A-Za-z]+)\s+(\d+):(\d+)$/;

      // -------------------------
      // Reference Search
      // -------------------------
      if (referencePattern.test(input)) {
        const parts = input.split(" ");

        const book = parts[0].toLowerCase();

        const chapterVerse = parts[1].split(":");

        const chapter = Number(chapterVerse[0]);
        const verseNumber = Number(chapterVerse[1]);

        const response = await axios.get(
          `http://localhost:5000/api/bible/${book}/${chapter}`
        );

        const chapterVerses = response.data;

        const currentIndex = chapterVerses.findIndex(
          (v) => v.verse === verseNumber
        );

        if (currentIndex === -1) {
          alert("Verse not found");
          return;
        }

        setVerse({
          chapterVerses,
          currentIndex,
        });

        return;
      }

      // -------------------------
      // Keyword Search
      // -------------------------
      const response = await axios.get(
        `http://localhost:5000/api/bible/search?q=${input}`
      );

      setSearchResults(response.data);

    } catch (error) {
      alert(
        error.response?.data?.message ||
        error.message
      );
    }
  };

  // ==========================
  // OPEN SEARCH RESULT
  // ==========================
  const openSearchVerse = async (verse) => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/bible/${verse.book}/${verse.chapter}`
      );

      const chapterVerses = response.data;

      const currentIndex =
        chapterVerses.findIndex(
          (v) => v.verse === verse.verse
        );

      navigate("/reading", {
        state: {
          chapterVerses,
          currentIndex,
        },
      });

    } catch (err) {

      console.log(err);

      alert("Unable to open verse.");

    }
  };

  // ==========================
  // OPEN READING
  // ==========================
  const openReading = () => {
    navigate("/reading", {
      state: verse,
    });
  };

  // ==========================
  // PRESENTATION
  // ==========================
  const openPresentation = () => {
    navigate("/presentation", {
      state: verse,
    });
  };

  // ==========================
  // CONTINUE READING
  // ==========================
  const continueReading = async () => {
    if (!reading) return;

    try {

      const response = await axios.get(
        `http://localhost:5000/api/bible/${reading.book.toLowerCase()}/${reading.chapter}`
      );

      const chapterVerses = response.data;

      const currentIndex =
        chapterVerses.findIndex(
          (v) => v.verse === reading.verse
        );

      navigate("/reading", {
        state: {
          chapterVerses,
          currentIndex,
        },
      });

    } catch (err) {

      console.log(err);

      alert("Unable to continue reading.");

    }
  };

  return (
    <>
      <Navbar
        reference={reference}
        setReference={setReference}
        searchVerse={searchVerse}
      />

      <div className="container">

        <WelcomeCard />

        {/* Reference Search Result */}
        {verse && (
          <div className="search-result">

            <h3>Search Result</h3>

            <h2>
              {verse.chapterVerses[
                verse.currentIndex
              ].book.toUpperCase()}{" "}
              {verse.chapterVerses[
                verse.currentIndex
              ].chapter}
              :
              {
                verse.chapterVerses[
                  verse.currentIndex
                ].verse
              }
            </h2>

            <p className="result-verse">
              {
                verse.chapterVerses[
                  verse.currentIndex
                ].text
              }
            </p>

            <small>
              Translation :
              {" "}
              {
                verse.chapterVerses[
                  verse.currentIndex
                ].translation
              }
            </small>

            <div className="result-buttons">

              <button onClick={openReading}>
                📖 Read Chapter
              </button>

              <button onClick={openPresentation}>
                🎥 Present Verse
              </button>

            </div>

          </div>
        )}

        {/* Keyword Search Result */}
        <SearchResults
          results={searchResults}
          onOpenVerse={openSearchVerse}
        />

        <ContinueReadingCard
          reading={reading}
          onContinue={continueReading}
        />

      </div>
    </>
  );
}

export default Home;