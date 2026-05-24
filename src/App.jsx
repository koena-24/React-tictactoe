import { useReducer } from "react";

import Board from "./components/Board";
import Status from "./components/Status";
import Controls from "./components/Controls";
import ScoreBoard from "./components/ScoreBoard";
import MoveHistory from "./components/MoveHistory";

import {
  gameReducer,
  initialState,
} from "./reducer/gameReducer";

function App() {
  const [state, dispatch] = useReducer(
    gameReducer,
    initialState
  );

  const handleMove = (index) => {
    dispatch({
      type: "MAKE_MOVE",
      payload: index,
    });
  };

  const handleReset = () => {
    dispatch({
      type: "RESET_GAME",
    });
  };

  const handleUndo = () => {
    dispatch({
      type: "UNDO_MOVE",
    });
  };

  const jumpToMove = (board, player) => {
    dispatch({
      type: "JUMP_TO_MOVE",
      payload: {
        board,
        player,
      },
    });
  };

  return (
    <div className="app">
      <div className="game-container">
        <h1>🎮 Advanced TicTacToe</h1>

        <ScoreBoard scores={state.scores} />

        <Status
          winner={state.winner}
          draw={state.draw}
          currentPlayer={state.currentPlayer}
        />

        <Board
          board={state.board}
          onMove={handleMove}
        />

        <Controls
          onReset={handleReset}
          onUndo={handleUndo}
        />

        <MoveHistory
          history={state.history}
          jumpToMove={jumpToMove}
        />
      </div>
    </div>
  );
}

export default App;