import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./TodayRemember.css";

function TodayRemember() {

  const navigate = useNavigate();

  const [stone, setStone] = useState(null);

  useEffect(() => {
    loadTodayStone();
  }, []);

  const loadTodayStone = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/ebenezers/today",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStone(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  if (!stone) return null;

  return (

    <section className="today-section">

      <h2>
        🌅 Remember His faithfulness today.
      </h2>

      <p className="today-subtitle">
        Every Ebenezer is a reminder that God has never left your side.
      </p>

      <div className="today-card">

        <div className="stone-icon">
          🪨
        </div>

        <h3>
          {stone.title}
        </h3>

        <p className="reason">
          {stone.reason}
        </p>

        <div className="verse-ref">
          📖 {stone.book} {stone.chapter}:{stone.verse}
        </div>

        <button
          className="visit-btn"
          onClick={() =>
            navigate(`/my-ebenezers/${stone._id}`)
          }
        >
          🪨 Visit this Ebenezer →
        </button>

      </div>

    </section>

  );

}

export default TodayRemember;