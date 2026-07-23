import { useEffect, useState } from "react";
import axios from "axios";

function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/favorites",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFavorites(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const addFavorite = async (verse) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/favorites",
        {
          book: verse.book,
          chapter: verse.chapter,
          verse: verse.verse,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await loadFavorites();

      return res.data.message;

    } catch (err) {
      throw err;
    }
  };

  return {
    favorites,
    addFavorite,
    loadFavorites,
  };
}

export default useFavorites;