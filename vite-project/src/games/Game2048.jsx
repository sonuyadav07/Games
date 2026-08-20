import { useState } from "react";

const emptyBoard = () => Array(16).fill(0);
const addTile = (board) => {
	const open = board.map((value, index) => value ? null : index).filter((index) => index !== null);
	if (!open.length) return board;
	const next = [...board];
	next[open[Math.floor(Math.random() * open.length)]] = Math.random() < 0.9 ? 2 : 4;
	return next;
};
const slide = (line) => {
	const packed = line.filter(Boolean);
	for (let index = 0; index < packed.length - 1; index += 1) if (packed[index] === packed[index + 1]) { packed[index] *= 2; packed.splice(index + 1, 1); }
	return [...packed, ...Array(4 - packed.length).fill(0)];
};
function Game2048() {
	const [board, setBoard] = useState(() => addTile(addTile(emptyBoard())));
	const [score, setScore] = useState(0);
	const move = (direction) => {
		const rows = Array.from({ length: 4 }, (_, row) => board.slice(row * 4, row * 4 + 4));
		const columns = Array.from({ length: 4 }, (_, column) => rows.map((row) => row[column]));
		const source = direction === "left" || direction === "right" ? rows : columns;
		const moved = source.map((line) => slide(direction === "right" || direction === "down" ? [...line].reverse() : line));
		const normalized = moved.map((line) => direction === "right" || direction === "down" ? line.reverse() : line);
		const next = direction === "left" || direction === "right" ? normalized.flat() : Array.from({ length: 4 }, (_, row) => normalized.map((column) => column[row])).flat();
		if (next.join() !== board.join()) { setBoard(addTile(next)); setScore((current) => current + 1); }
	};
	const reset = () => { setBoard(addTile(addTile(emptyBoard()))); setScore(0); };
	return <div className="game-panel tile-panel"><div className="tile-top"><p className="status">Score <strong>{score}</strong></p><p className="tile-hint">Combine matching numbers</p></div><div className="tile-board">{board.map((tile, index) => <div className={`tile tile-${tile}`} key={index}>{tile || ""}</div>)}</div><div className="direction-controls">{["up", "left", "down", "right"].map((direction) => <button key={direction} aria-label={`Move ${direction}`} onClick={() => move(direction)}>{direction === "up" ? "↑" : direction === "left" ? "←" : direction === "down" ? "↓" : "→"}</button>)}</div><button className="text-button" onClick={reset}>↻ New board</button></div>;
}

export default Game2048;
