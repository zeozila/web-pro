import { useState } from 'react';

// Exercise 1: boolean state
function ToggleDetail() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="box">
      <h3>Exercise 1 · Toggle visibility</h3>
      <button onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? 'Hide details' : 'Show details'}
      </button>
      {isVisible && (
        <p>When state changes, React runs my component again and updates only what changed on the screen.</p>
      )}
    </div>
  );
}

// Exercise 2: array state – never push, always make a new array
function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  function addTask() {
    if (!input.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), text: input.trim() }]);
    setInput('');
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="box">
      <h3>Exercise 2 · Add &amp; remove items</h3>
      <div className="row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="e.g. Study for the final"
          aria-label="New task"
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul className="items">
        {tasks.map((t) => (
          <li key={t.id}>
            {t.text}
            <button className="small-btn" onClick={() => removeTask(t.id)} aria-label={`Remove ${t.text}`}>✕</button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p className="small">No tasks yet.</p>}
    </div>
  );
}

// Exercise 3: the parent owns the state, children only get props + callbacks
function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div className="player">
      <h4>{name}: {score}</h4>
      <button onClick={onDecrement}>−</button>
      <button onClick={onIncrement}>+</button>
    </div>
  );
}

function ScoreBoard() {
  const [scores, setScores] = useState({ bilguun: 0, temuulen: 0 });

  function change(player, amount) {
    setScores((prev) => ({ ...prev, [player]: prev[player] + amount }));
  }

  return (
    <div className="box">
      <h3>Exercise 3 · Lifting state up</h3>
      <div className="row">
        <PlayerScore name="Bilguun" score={scores.bilguun}
          onIncrement={() => change('bilguun', 1)} onDecrement={() => change('bilguun', -1)} />
        <PlayerScore name="Temuulen" score={scores.temuulen}
          onIncrement={() => change('temuulen', 1)} onDecrement={() => change('temuulen', -1)} />
      </div>
      <p><strong>Total: {scores.bilguun + scores.temuulen}</strong></p>
    </div>
  );
}

function StatePage() {
  return (
    <section>
      <h2>Week 12 — useState</h2>
      <ToggleDetail />
      <TaskList />
      <ScoreBoard />
    </section>
  );
}

export default StatePage;
