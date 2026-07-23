import "./StatisticsCards.css";

function StatisticsCards({ ebenezers }) {

  const total = ebenezers.length;

  const waiting = ebenezers.filter(
    (e) => e.status === "waiting"
  ).length;

  const answered = ebenezers.filter(
    (e) => e.status === "answered"
  ).length;

  return (
    <div className="statistics-grid">

      <div className="stat-card">
        <h2>{total}</h2>
        <p>🪨 Ebenezers Raised</p>
      </div>

      <div className="stat-card">
        <h2>{waiting}</h2>
        <p>🙏 Waiting</p>
      </div>

      <div className="stat-card">
        <h2>{answered}</h2>
        <p>✅ Answered</p>
      </div>

    </div>
  );
}

export default StatisticsCards;