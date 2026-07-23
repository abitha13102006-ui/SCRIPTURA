import { useNavigate } from "react-router-dom";
import "./EbenezerCard.css";

function EbenezerCard({ stone }) {

  const navigate = useNavigate();

  return (

    <div className="ebenezer-card">

      {/* Stone Icon */}
      <div className="stone-icon">
        🪨
      </div>

      {/* Title */}
      <h2>
        {stone.title}
      </h2>

      {/* Divider */}
      <div className="card-divider"></div>

      {/* Badges */}
      <div className="badges">

        <span className="verse-reference">
          📖 {stone.book.toUpperCase()} {stone.chapter}:{stone.verse}
        </span>

        <span className="season-badge">
          🌱 {stone.season || stone.lifeSeason}
        </span>

      </div>

      {/* Date */}
      <p className="created-date">

        {new Date(stone.createdAt).toLocaleDateString(
          "en-GB",
          {
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        )}

      </p>

      {/* Divider */}
      <div className="card-divider"></div>

      {/* Why Heading */}
      <p className="reason-heading">
        ❤️ Why I raised this memorial
      </p>

      {/* Reason Preview */}
      <p className="reason-preview">

        {stone.reason.length > 120
          ? stone.reason.substring(0, 120) + "..."
          : stone.reason}

      </p>

      {/* Journey Status */}
      <div className="journey">

        {stone.status === "answered" ? (

          <span className="answered">
            🌅 God Answered
          </span>

        ) : (

          <span className="waiting">
            🪨 Waiting Upon God
          </span>

        )}

      </div>

      {/* Button */}
      <button
        className="remember-button"
        onClick={() =>
          navigate(`/my-ebenezers/${stone._id}`)
        }
      >

        ❤️ Remember Again →

      </button>

    </div>

  );

}

export default EbenezerCard;