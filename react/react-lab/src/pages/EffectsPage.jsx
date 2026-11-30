import { useState, useEffect } from 'react';

// Exercise 1: sync document.title with state
function TitleSync() {
  const [text, setText] = useState('');

  useEffect(() => {
    document.title = text ? `Typing: ${text}` : 'React Lab · Munkhbold Bilguun';
  }, [text]); // runs only when text changes

  // put the title back when I leave this page
  useEffect(() => {
    return () => { document.title = 'React Lab · Munkhbold Bilguun'; };
  }, []);

  return (
    <div className="box">
      <h3>Exercise 1 · Page title sync</h3>
      <label htmlFor="title-input">Type something and look at the browser tab:</label>
      <input id="title-input" value={text} onChange={(e) => setText(e.target.value)} />
    </div>
  );
}

// Exercise 2: fetch with loading + error states
function UserCard() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false; // if userId changes fast, ignore old answers
    setLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => { if (!ignore) setUser(data); })
      .catch((err) => { if (!ignore) setError(err.message); })
      .finally(() => { if (!ignore) setLoading(false); });

    return () => { ignore = true; };
  }, [userId]);

  return (
    <div className="box">
      <h3>Exercise 2 · Fetch a user</h3>
      <div className="row">
        <button onClick={() => setUserId((id) => Math.max(1, id - 1))}>◀ Prev</button>
        <span>User #{userId}</span>
        <button onClick={() => setUserId((id) => Math.min(10, id + 1))}>Next ▶</button>
      </div>
      {loading && <p>Loading…</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && user && (
        <ul>
          <li><strong>Name:</strong> {user.name}</li>
          <li><strong>Email:</strong> {user.email}</li>
          <li><strong>City:</strong> {user.address.city}</li>
          <li><strong>Company:</strong> {user.company.name}</li>
        </ul>
      )}
    </div>
  );
}

// Exercise 3: setInterval + cleanup with clearInterval
function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // without this the timer would keep running
  }, [running]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
  const ss = String(seconds % 60).padStart(2, '0');

  return (
    <div className="box">
      <h3>Exercise 3 · Stopwatch</h3>
      <p className="big">{mm}:{ss}</p>
      <div className="row">
        <button onClick={() => setRunning(true)} disabled={running}>Start</button>
        <button onClick={() => setRunning(false)} disabled={!running}>Stop</button>
        <button onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button>
      </div>
    </div>
  );
}

function EffectsPage() {
  return (
    <section>
      <h2>Week 12 — useEffect</h2>
      <TitleSync />
      <UserCard />
      <Stopwatch />
    </section>
  );
}

export default EffectsPage;
