import "./EbenezerPrompt.css";

function EbenezerPrompt({
  visible,
  onCreate,
  onLater,
}) {

  if (!visible) return null;

  return (
    <div className="ebenezer-prompt">

      <h3>✨ God may be speaking to you</h3>

      <p>
        Would you like to remember
        this moment forever?
      </p>

      <div className="prompt-buttons">

        <button
          className="create-btn"
          onClick={onCreate}
        >
          🪨 Raise an Ebenezer
        </button>

        <button
          className="later-btn"
          onClick={onLater}
        >
          Later
        </button>

      </div>

    </div>
  );
}

export default EbenezerPrompt;