const MoveHistory = ({ history, jumpToMove }) => {
  return (
    <div className="history">
      <h3>🧠 Move History</h3>

      {history.map((move, index) => (
        <button
          key={index}
          onClick={() =>
            jumpToMove(move, index % 2 === 0 ? "X" : "O")
          }
        >
          Move {index + 1}
        </button>
      ))}
    </div>
  );
};

export default MoveHistory;