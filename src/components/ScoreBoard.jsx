const ScoreBoard = ({ scores }) => {
  return (
    <div className="scoreboard">
      <div>❌ X: {scores.X}</div>
      <div>⭕ O: {scores.O}</div>
      <div>🤝 Draws: {scores.draws}</div>
    </div>
  );
};

export default ScoreBoard;