import { useState } from 'react';
import './app.css';

function Card({ card }) {
  if (card.hidden) {
    return <div className="card back">?</div>;
  }

  const isRed = card.suit === '♥' || card.suit === '♦';

  return (
    <div className={`card ${isRed ? 'red' : 'black'}`}>
      <span className="rank">{card.rank}</span>
      <span className="suit">{card.suit}</span>
    </div>
  );
}

export default function App() {
  // Демо-данные для отображения (потом замените на ответ с бэкенда)
  const [dealerCards, setDealerCards] = useState([
    { rank: 'K', suit: '♠' },
    { rank: '?', suit: '?', hidden: true },
  ]);
  const [playerCards, setPlayerCards] = useState([
    { rank: 'A', suit: '♥' },
    { rank: '9', suit: '♣' },
  ]);
  const [dealerScore, setDealerScore] = useState(10);
  const [playerScore, setPlayerScore] = useState(20);
  const [status, setStatus] = useState('Ваш ход');

  // Пример вызова вашего Express API
  async function handleAction(endpoint) {
    try {
      const res = await fetch(`http://localhost:3000/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();

      // Ожидаемый формат ответа от бэка:
      // { dealerCards, playerCards, dealerScore, playerScore, status }
      if (data.dealerCards) setDealerCards(data.dealerCards);
      if (data.playerCards) setPlayerCards(data.playerCards);
      if (data.dealerScore !== undefined) setDealerScore(data.dealerScore);
      if (data.playerScore !== undefined) setPlayerScore(data.playerScore);
      if (data.status) setStatus(data.status);
    } catch {
      setStatus('Нет связи с сервером');
    }
  }

  return (
    <div className="table">
      <h1>Blackjack</h1>

      <div className="zone">
        <h2>Дилер ({dealerScore})</h2>
        <div className="cards">
          {dealerCards.map((card, i) => (
            <Card key={i} card={card} />
          ))}
        </div>
      </div>

      <div className="status">{status}</div>

      <div className="zone">
        <h2>Вы ({playerScore})</h2>
        <div className="cards">
          {playerCards.map((card, i) => (
            <Card key={i} card={card} />
          ))}
        </div>
      </div>

      <div className="controls">
        <button onClick={() => handleAction('start')}>Новая игра</button>
        <button onClick={() => handleAction('hit')}>Ещё (Hit)</button>
        <button onClick={() => handleAction('stand')}>Хватит (Stand)</button>
      </div>
    </div>
  );
}