export const initialState = {
  board: Array(9).fill(null),
  currentPlayer: "X",
  winner: null,
  draw: false,
  scores: {
    X: 0,
    O: 0,
    draws: 0,
  },
  history: [],
};

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const checkWinner = (board) => {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      return board[a];
    }
  }

  return null;
};

export const gameReducer = (state, action) => {
  switch (action.type) {
    case "MAKE_MOVE": {
      const index = action.payload;

      if (
        state.board[index] ||
        state.winner ||
        state.draw
      ) {
        return state;
      }

      const updatedBoard = [...state.board];
      updatedBoard[index] = state.currentPlayer;

      const winner = checkWinner(updatedBoard);

      const draw =
        !winner && updatedBoard.every((cell) => cell !== null);

      const updatedScores = { ...state.scores };

      if (winner) {
        updatedScores[winner]++;
      }

      if (draw) {
        updatedScores.draws++;
      }

      return {
        ...state,
        board: updatedBoard,
        winner,
        draw,
        scores: updatedScores,
        history: [...state.history, state.board],
        currentPlayer:
          state.currentPlayer === "X" ? "O" : "X",
      };
    }

    case "RESET_GAME":
      return {
        ...state,
        board: Array(9).fill(null),
        currentPlayer: "X",
        winner: null,
        draw: false,
        history: [],
      };

    case "UNDO_MOVE": {
      if (state.history.length === 0) return state;

      const previousBoard =
        state.history[state.history.length - 1];

      return {
        ...state,
        board: previousBoard,
        history: state.history.slice(0, -1),
        winner: null,
        draw: false,
        currentPlayer:
          state.currentPlayer === "X" ? "O" : "X",
      };
    }

    case "JUMP_TO_MOVE": {
      return {
        ...state,
        board: action.payload.board,
        currentPlayer: action.payload.player,
        winner: null,
        draw: false,
      };
    }

    default:
      return state;
  }
};