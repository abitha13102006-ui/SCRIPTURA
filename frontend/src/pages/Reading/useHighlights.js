import { useEffect, useState } from "react";
import axios from "axios";

function useHighlights() {
  const [highlights, setHighlights] = useState({});

  useEffect(() => {
    loadHighlights();
  }, []);

  const loadHighlights = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/highlights",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const loadedHighlights = {};

      res.data.forEach((highlight) => {
        loadedHighlights[highlight.verse] =
          highlight.color;
      });

      setHighlights(loadedHighlights);

    } catch (err) {
      console.log(err);
    }
  };

  const addHighlight = async (
    verse,
    color
  ) => {
    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/highlights",
        {
          book: verse.book,
          chapter: verse.chapter,
          verse: verse.verse,
          color,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setHighlights((prev) => ({
        ...prev,
        [verse.verse]: color,
      }));

    } catch (err) {
      throw err;
    }
  };

  return {
    highlights,
    addHighlight,
    loadHighlights,
  };
}

export default useHighlights;