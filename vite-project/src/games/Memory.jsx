import { useState } from "react";

const symbols = ["☀", "☁", "☂", "☾", "★", "♣"];
const newCards = () => [...symbols, ...symbols].sort(() => Math.random() - 0.5).map((symbol, index) => ({ id: index, symbol, flipped: false, matched: false }));
function Memory() {
	const [cards, setCards] = useState(newCards);
	const [open, setOpen] = useState([]);
	const [moves, setMoves] = useState(0);
	const chooseCard = (id) => {
		if (open.length === 2 || open.includes(id) || cards.find((card) => card.id === id).matched) return;
		const nextOpen = [...open, id];
		setOpen(nextOpen);
		setCards((current) => current.map((card) => card.id === id ? { ...card, flipped: true } : card));
		if (nextOpen.length === 2) {
			const [first, second] = nextOpen.map((cardId) => cards.find((card) => card.id === cardId));
			setMoves((current) => current + 1);
			if (first.symbol === second.symbol) { setCards((current) => current.map((card) => nextOpen.includes(card.id) ? { ...card, matched: true } : card)); setOpen([]); }
			else setTimeout(() => { setCards((current) => current.map((card) => nextOpen.includes(card.id) ? { ...card, flipped: false } : card)); setOpen([]); }, 700);
		}
	};
	const reset = () => { setCards(newCards()); setOpen([]); setMoves(0); };
	return <div className="game-panel memory-panel"><div className="memory-meta"><p className="status">Find the pairs</p><span>{moves} moves</span></div><div className="memory-grid">{cards.map((card) => <button key={card.id} className={`memory-card ${card.flipped || card.matched ? "revealed" : ""} ${card.matched ? "matched" : ""}`} onClick={() => chooseCard(card.id)}>{card.flipped || card.matched ? card.symbol : "?"}</button>)}</div><button className="action-button" onClick={reset}>↻ Shuffle cards</button></div>;
}

export default Memory;
