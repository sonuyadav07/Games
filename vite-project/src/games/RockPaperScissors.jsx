import { useState } from "react";

const moves = [{ name: "Rock", icon: "✊" }, { name: "Paper", icon: "✋" }, { name: "Scissors", icon: "✌" }];
const randomMove = () => moves[Math.floor(Math.random() * moves.length)].name;
function RockPaperScissors() {
	const [result, setResult] = useState("Make your move");
	const [score, setScore] = useState({ you: 0, computer: 0 });
	const play = (move) => {
		const computer = randomMove();
		const won = (move === "Rock" && computer === "Scissors") || (move === "Paper" && computer === "Rock") || (move === "Scissors" && computer === "Paper");
		const draw = move === computer;
		setResult(draw ? `Both chose ${computer}. Draw!` : won ? `You chose ${move}; computer chose ${computer}. You win!` : `You chose ${move}; computer chose ${computer}. Try again!`);
		if (!draw) setScore((current) => ({ you: current.you + (won ? 1 : 0), computer: current.computer + (won ? 0 : 1) }));
	};
	return <div className="game-panel rps-panel"><p className="status">{result}</p><div className="score-row"><span>You <strong>{score.you}</strong></span><i>:</i><span><strong>{score.computer}</strong> Computer</span></div><div className="move-grid">{moves.map(({ name, icon }) => <button className="move-button" key={name} onClick={() => play(name)}><span>{icon}</span><small>{name}</small></button>)}</div><button className="text-button" onClick={() => { setScore({ you: 0, computer: 0 }); setResult("Make your move"); }}>↻ Reset score</button></div>;
}

export default RockPaperScissors;
