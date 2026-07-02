import "./ScoreCard.css";

function ScoreCard({ score }) {

  const circleStyle = {
    background: `conic-gradient(
      #3B82F6 ${score}%,
      #334155 ${score}%
    )`,
  };

  return (

    <div className="score-card">

      <h2>ATS Score</h2>

      <div className="score-circle" style={circleStyle}>

        <div className="score-inner">

          <span>{score}%</span>

        </div>

      </div>

      <p>Excellent Match</p>

    </div>

  );
}

export default ScoreCard;