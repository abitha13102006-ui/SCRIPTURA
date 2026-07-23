import { useEffect, useState } from "react";
import axios from "axios";
import "./Favorites.css";

function Favorites() {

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

  const deleteFavorite = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/favorites/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFavorites(
        favorites.filter((fav) => fav._id !== id)
      );

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <div className="favorites-page">

      <h1 className="fav-title">
        ⭐ Favorites
      </h1>

      {favorites.length === 0 ? (

        <p className="empty">
          No favorites yet
        </p>

      ) : (

        <div className="fav-list">

          {favorites.map((fav) => (

            <div
              className="fav-item"
              key={fav._id}
            >

              <div className="fav-ref">
                {fav.book} {fav.chapter}:{fav.verse}
              </div>

              <div className="fav-text">
                {fav.text}
              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteFavorite(fav._id)
                }
              >
                🗑 Remove
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Favorites;