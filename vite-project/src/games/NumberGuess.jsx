import { useState } from "react";

function NumberGuess() {
	const [target, setTarget] = useState(() => Math.floor(Math.random() * 100) + 1);
	const [guess, setGuess] = useState("");
	const [message, setMessage] = useState("I'm thinking of a number between 1 and 100.");
	const [attempts, setAttempts] = useState(0);
	const submitGuess = (event) => {
		event.preventDefault();
		const number = Number(guess);
		if (!number || number < 1 || number > 100) { setMessage("Enter a whole number from 1 to 100."); return; }
		const nextAttempts = attempts + 1;
		setAttempts(nextAttempts);
		setMessage(number === target ? `You got it in ${nextAttempts} ${nextAttempts === 1 ? "guess" : "guesses"}!` : number < target ? "Too low. Reach a little higher." : "Too high. Come back down a bit.");
		setGuess("");
	};
	const reset = () => { setTarget(Math.floor(Math.random() * 100) + 1); setAttempts(0); setGuess(""); setMessage("I'm thinking of a number between 1 and 100."); };
	return <div className="game-panel guess-panel"><div className="big-question">?</div><p className="status">{message}</p><form className="guess-form" onSubmit={submitGuess}><input type="number" min="1" max="100" value={guess} onChange={(event) => setGuess(event.target.value)} placeholder="Your guess" aria-label="Your guess" /><button className="action-button" type="submit">Try it</button></form><p className="attempts">Attempts: <strong>{attempts}</strong></p><button className="text-button" onClick={reset}>↻ New number</button></div>;
}

export default NumberGuess;
