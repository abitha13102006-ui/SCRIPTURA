import { useState } from "react";
import axios from "axios";

import "./EbenezerModal.css";

function EbenezerModal({
  isOpen,
  onClose,
  verse,
  onSuccess,
}) {
  const [season, setSeason] = useState("");
  const [title, setTitle] = useState("");
  const [reason, setReason] =useState("");
  const [prayer, setPrayer] = useState("");

  if (!isOpen) return null;

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/ebenezers",
        {
          book: verse.book,
          chapter: verse.chapter,
          verse: verse.verse,
          translation: verse.translation,
          verseText: verse.text,
          season,
          title,
          reason,
          prayer,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("🪨 Another Ebenezer has been raised.");

      setSeason("");
      setTitle("");
      setReason("");
      setPrayer("");

      onSuccess();
      onClose();

    } catch (err) {
      console.log(err);
      alert("Unable to create Ebenezer.");
    }
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>🪨 Raise an Ebenezer</h2>

        <p className="verse-reference">
          {verse.book.toUpperCase()} {verse.chapter}:{verse.verse}
        </p>

        <label>
          What season of life are you in?
        </label>

        <input
          type="text"
          placeholder="Example: Zoho Interview"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
        />

        <label>
          What would you like to call this remembrance?
        </label>

        <input
          type="text"
          placeholder="Example: God gave me peace"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>
          Why are you raising this Ebenezer?
        </label>

        <textarea
          placeholder="God spoke to me through this verse..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <label>
          Prayer
        </label>

        <textarea
          placeholder="Write your prayer here..."
          value={prayer}
          onChange={(e) => setPrayer(e.target.value)}
        />

        <div className="modal-buttons">

          <button onClick={onClose}>
            Cancel
          </button>

          <button onClick={handleSave}>
            🪨 Raise Ebenezer
          </button>

        </div>

      </div>

    </div>
  );
}

export default EbenezerModal;