const Controls = ({ onReset, onUndo }) => {
  return (
    <div className="controls">
      <button onClick={onReset}>🔁 Restart</button>
      <button onClick={onUndo}>⏪ Undo</button>
    </div>
  );
};

export default Controls;