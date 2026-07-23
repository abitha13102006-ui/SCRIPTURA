import "./ContinueReadingCard.css";

function ContinueReadingCard({ onContinue }) {

  return (

    <div className="continue-card">

      <h2>📖 Continue Reading</h2>

      <p>

        Continue where you left off.

      </p>

      <button onClick={onContinue}>

        Continue →

      </button>

    </div>

  );

}

export default ContinueReadingCard;