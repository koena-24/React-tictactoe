import Square from "./Square";

const Board = ({ board, onMove }) => {
  return (
    <div className="board">
      {board.map((cell, index) => (
        <Square
          key={index}
          value={cell}
          onClick={() => onMove(index)}
        />
      ))}
    </div>
  );
};

export default Board;