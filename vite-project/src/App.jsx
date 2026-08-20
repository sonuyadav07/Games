import { useState } from "react";
import Game2048 from "./games/Game2048";
import Memory from "./games/Memory";
import NumberGuess from "./games/NumberGuess";
import RockPaperScissors from "./games/RockPaperScissors";
import "./App.css";

const games = [
  { id: "tictactoe", title: "Tic-Tac-Toe", icon: "XO", color: "coral", description: "Outsmart the other player." },
  { id: "2048", title: "2048", icon: "2K", color: "gold", description: "Merge tiles to reach 2048." },
  { id: "memory", title: "Memory Match", icon: "✦", color: "mint", description: "Find every matching pair." },
  { id: "guess", title: "Number Guess", icon: "?", color: "blue", description: "Crack the secret number." },
  { id: "rps", title: "Rock Paper Scissors", icon: "✊", color: "violet", description: "Make your move and win." },
];

function App() {
  const [activeGame, setActiveGame] = useState(null);
  const game = games.find(({ id }) => id === activeGame);
  const renderGame = () => {
    if (activeGame === "2048") return <Game2048 />;
    if (activeGame === "memory") return <Memory />;
    if (activeGame === "guess") return <NumberGuess />;
    if (activeGame === "rps") return <RockPaperScissors />;
    return <TicTacToe />;
  };

  return (
    <main className="arcade-shell">
      <header className="topbar"><div className="brand"><span className="brand-mark">✳</span><span>PLAYGROUND</span></div>{activeGame ? <button className="header-back" onClick={() => setActiveGame(null)}>← Back to home</button> : <span className="topbar-note">FIVE MINUTES OF FUN</span>}</header>
      {!game ? <>
        <section className="intro"><p className="eyebrow">YOUR MINI ARCADE</p><h1>Pick a game.<br /><em>Make a little magic.</em></h1><p className="intro-copy">Five bite-sized challenges, zero downloads. Choose your favorite and see what you can do.</p></section>
        <section className="selection-section"><div className="selection-heading"><div><p className="eyebrow">GAME DIRECTORY</p><h2>All games, one place.</h2></div><span className="game-count">{games.length} GAMES AVAILABLE</span></div><nav className="game-picker" aria-label="Game list">{games.map((item, index) => <button className="game-tab" key={item.id} onClick={() => setActiveGame(item.id)}><span className={`tab-icon ${item.color}`}>{item.icon}</span><span className="tab-copy"><strong>0{index + 1} / {item.title}</strong><small>{item.description}</small></span><span className="tab-arrow">↗</span></button>)}</nav></section>
      </> : <section className="game-stage"><button className="back-button" onClick={() => setActiveGame(null)}>← Back to games</button><div className="stage-heading"><div><p className="eyebrow">NOW PLAYING</p><h2>{game.title}</h2></div><span className={`stage-dot ${game.color}`} /></div><div className="game-content">{renderGame()}</div></section>}
      <footer><span>Built for curious minds</span><span>Use your brain · Trust your instincts · Have fun</span></footer>
    </main>
  );
}

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);
  const handleClick = (index) => {
    if (board[index] || winner) return;
    const next = [...board];
    next[index] = xIsNext ? "X" : "O";
    setBoard(next);
    setXIsNext(!xIsNext);
  };
  return <div className="game-panel tic-panel"><p className="status">{winner ? `Player ${winner} wins!` : isDraw ? "It's a draw!" : `Player ${xIsNext ? "X" : "O"}'s turn`}</p><div className="board">{board.map((square, index) => <button aria-label={`Square ${index + 1}`} key={index} className={`square ${square ? square.toLowerCase() : ""}`} onClick={() => handleClick(index)}>{square}</button>)}</div><button className="action-button" onClick={() => { setBoard(Array(9).fill(null)); setXIsNext(true); }}>↻ Restart round</button></div>;
}

function calculateWinner(board) {
  const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  for (const [a, b, c] of lines) if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  return null;
}

export default App;