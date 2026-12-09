
import { useState } from 'react';
import './App.css';

const ladders = {
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  63: 81,
  71: 91,
};

const snakes = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
};

const rules =
  'Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.';

function App() {
  // Player and game states
  const [player1, setPlayer1] = useState(1);
  const [player2, setPlayer2] = useState(1);
  const [turn, setTurn] = useState(1);
  const [dice, setDice] = useState(null);
  const [winner, setWinner] = useState(null);

  const [message, setMessage] = useState(
    'Player 1 starts. Roll the dice!'
  );

  // Generate board numbers
  const squares = [];

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const number =
        row % 2 === 0
          ? 100 - row * 10 - col
          : 91 - row * 10 + col;

      squares.push(number);
    }
  }

  // Dice rolling function
  const rollDice = () => {
    if (winner !== null) return;

    const roll = Math.floor(Math.random() * 6) + 1;

    setDice(roll);

    const currentPosition =
      turn === 1 ? player1 : player2;

    let newPosition = currentPosition + roll;

    let resultMessage = `Player ${turn} rolled ${roll}. `;

    if (newPosition > 100) {
      resultMessage +=
        'You need an exact roll to reach 100. Stay in place.';
    } else {
      // Ladder movement
      if (ladders[newPosition]) {
        const destination = ladders[newPosition];

        resultMessage +=
          `You climbed a ladder from ${newPosition} to ${destination}! `;

        newPosition = destination;
      }

      // Snake movement
      else if (snakes[newPosition]) {
        const destination = snakes[newPosition];

        resultMessage +=
          `You slid down a snake from ${newPosition} to ${destination}! `;

        newPosition = destination;
      } else {
        resultMessage += `You moved to square ${newPosition}. `;
      }

      // Update player position
      if (turn === 1) {
        setPlayer1(newPosition);
      } else {
        setPlayer2(newPosition);
      }

      // Check for winner
      if (newPosition === 100) {
        setWinner(turn);

        resultMessage +=
          `Congratulations! Player ${turn} wins!`;

        setMessage(resultMessage);
        return;
      }
    }

    setMessage(resultMessage);

    // Switch turns
    setTurn((previousTurn) => (previousTurn === 1 ? 2 : 1));
  };

  // Reset game
  const resetGame = () => {
    setPlayer1(1);
    setPlayer2(1);
    setTurn(1);
    setDice(null);
    setWinner(null);

    setMessage('Player 1 starts. Roll the dice!');
  };

  return (
    <div className="page">
      <div className="game-container">
        {/* Game Title */}
        <h1>Snake & Ladders</h1>

        {/* Player Information */}
        <div className="top-bar">
          <div className="players">
            <span
              className={
                winner === null && turn === 1 ? "player active" : "player"
              }
            >
              👤 Player 1
            </span>

            <span
              className={
                winner === null && turn === 2 ? "player active" : "player"
              }
            >
              👤 Player 2
            </span>
          </div>

          <div className="legend">
            <span>
              <i className="red-dot"></i> P1
            </span>

            <span>
              <i className="blue-dot"></i> P2
            </span>
          </div>
        </div>

        {/* Turn Information */}
        <div className="turn-info">
          <span>Turn:</span>

          <span className="turn-badge">
            {winner !== null ? "Finished" : `P${turn}`}
          </span>

          <span className="dice-result">Dice: {dice ?? "—"}</span>
        </div>

        {/* Game Board */}
        <div className="game-board">
          {squares.map((number) => (
            <div className="cell" key={number}>
              <span className="cell-number">{number}</span>

              {ladders[number] && (
                <span className="ladder">🪜 {ladders[number]}</span>
              )}

              {snakes[number] && (
                <span className="snake">🐍 {snakes[number]}</span>
              )}

              <div className="tokens">
                {player1 === number && (
                  <span
                    className="token player-one"
                    aria-label="Player 1"
                    title="Player 1"
                  >
                    P1
                  </span>
                )}

                {player2 === number && (
                  <span
                    className="token player-two"
                    aria-label="Player 2"
                    title="Player 2"
                  >
                    P2
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Game Controls */}
        <div className="controls">
          <button
            className="roll-btn"
            onClick={rollDice}
            disabled={winner !== null}
          >
            🎲 {winner !== null ? "Roll Dice (0)" : "Roll Dice"}
          </button>

          <button className="reset-btn" onClick={resetGame}>
            Reset
          </button>
        </div>

        {/* Game Status */}
        <div
          className="game-status"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {message}
        </div>

        {/* Winner and Loser */}
        {winner !== null && (
          <div className="winner-message">
            <h2>🏆 Player {winner} Wins!</h2>

            <p>Player {winner === 1 ? 2 : 1} Loses!</p>

            <p>Congratulations! 🎉</p>
          </div>
        )}

        {/* Permanent Rules */}
        <p className="rules">{rules}</p>
      </div>
    </div>
  );
}

export default App;
