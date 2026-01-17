import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

function App() {
  const [mode, setMode] = useState('game'); 
  const [display, setDisplay] = useState('');
  const [problem, setProblem] = useState({ q: '', a: 0 });
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  // CALCULATOR STATES
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [firstOp, setFirstOp] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const generateProblem = useCallback(() => {
    const n1 = Math.floor(Math.random() * 12) + 1;
    const n2 = Math.floor(Math.random() * 12) + 1;
    const op = Math.random() > 0.5 ? '+' : '-';
    setProblem({ q: `${n1} ${op} ${n2}`, a: op === '+' ? n1 + n2 : n1 - n2 });
    setDisplay('');
    setFeedback('');
  }, []);

  useEffect(() => { if (mode === 'game') generateProblem(); }, [mode, generateProblem]);

  const handleGameInput = (digit) => setDisplay(prev => prev + digit);

  const checkAnswer = () => {
    if (parseInt(display) === problem.a) {
      setScore(s => s + 10);
      setFeedback('Excellent! 🌟');
      setTimeout(generateProblem, 1000);
    } else {
      setFeedback('Try Again! ❌');
      setDisplay('');
    }
  };

  // CALCULATOR LOGIC
  const handleCalcDigit = (digit) => {
    if (waiting) { setCalcDisplay(String(digit)); setWaiting(false); }
    else { setCalcDisplay(calcDisplay === '0' ? String(digit) : calcDisplay + digit); }
  };

  return (
    <div className="app-viewport">
      <div className="math-card">
        <div className="tab-switcher">
          <button className={mode === 'calc' ? 'active' : ''} onClick={() => setMode('calc')}>Calculator</button>
          <button className={mode === 'game' ? 'active' : ''} onClick={() => setMode('game')}>Math Game</button>
        </div>

        {mode === 'calc' ? (
          <div className="calc-view">
            <div className="calc-screen">{calcDisplay}</div>
            <div className="calc-buttons">
              <button onClick={() => setCalcDisplay('0')} className="btn gray">AC</button>
              <button onClick={() => {setFirstOp(parseFloat(calcDisplay)); setOperator('/'); setWaiting(true)}} className="btn orange">÷</button>
              <button onClick={() => {setFirstOp(parseFloat(calcDisplay)); setOperator('*'); setWaiting(true)}} className="btn orange">×</button>
              <button onClick={() => {setFirstOp(parseFloat(calcDisplay)); setOperator('-'); setWaiting(true)}} className="btn orange">−</button>
              {[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(n => (
                <button key={n} onClick={() => handleCalcDigit(n)} className="btn">{n}</button>
              ))}
              <button onClick={() => {setFirstOp(parseFloat(calcDisplay)); setOperator('+'); setWaiting(true)}} className="btn orange">+</button>
              <button onClick={() => {
                const res = eval(`${firstOp}${operator}${calcDisplay}`);
                setCalcDisplay(String(res)); setFirstOp(null); setOperator(null);
              }} className="btn orange">=</button>
            </div>
          </div>
        ) : (
          <div className="game-view">
            <div className="game-stats">Score: {score}</div>
            {/* THIS IS THE QUESTION BOX - NOW WRAPPED FOR VISIBILITY */}
            <div className="game-question-area">
              <h2 className="question-text">{problem.q} = ?</h2>
            </div>
            <div className="game-input-row">
              <input type="text" readOnly value={display} placeholder="?" />
              <button className="submit-btn" onClick={checkAnswer}>Check</button>
            </div>
            <div className="game-feedback">{feedback}</div>
            <div className="game-numpad">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => (
                <button key={n} onClick={() => handleGameInput(n)}>{n}</button>
              ))}
              <button onClick={() => setDisplay('')}>C</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;