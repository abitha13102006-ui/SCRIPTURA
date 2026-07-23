import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import "./EbenezerDetails.css";

function EbenezerDetails() {

  const { id } = useParams();

  const [stone, setStone] = useState(null);

  useEffect(() => {
    loadStone();
  }, []);

  const loadStone = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        `http://localhost:5000/api/ebenezers/${id}`,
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

  if (!stone) {

    return <h2>Loading...</h2>;

  }

  return (

<div className="ebenezer-details">

    <section className="memorial-hero">

        <div className="stone-circle">

            🪨

        </div>

        <h1>

            {stone.title}

        </h1>

        <p className="created-date">

            {new Date(stone.createdAt).toLocaleDateString(
                "en-GB",
                {
                    day:"numeric",
                    month:"long",
                    year:"numeric"
                }
            )}

        </p>

        <p className="hero-message">

            Every memorial reminds us
            that God has never failed us.

        </p>

    </section>
    {/* ==========================
    GOD'S WORD
========================== */}

<section className="scripture-section">

    <div className="scripture-card">

        <span className="scripture-title">

            ✨ GOD'S WORD

        </span>

        <p className="scripture-text">

            "{stone.verseText}"

        </p>

        <div className="scripture-reference">

            {stone.book.toUpperCase()}{" "}
            {stone.chapter}:{stone.verse}

            {" "}({stone.translation})

        </div>

    </div>

</section>
{/* ==========================
    MY SEASON
========================== */}

<section className="memorial-section">

    <div className="section-header">

        🌱 My Season

    </div>

    <div className="season-card">

        {stone.season || stone.lifeSeason}

    </div>

</section>

</div>

);
}

export default EbenezerDetails;