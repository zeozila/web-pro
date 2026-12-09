import { useState, useEffect } from 'react';

// Exercise 3: setInterval inside useEffect, cleared in the cleanup
export default function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return; // do nothing when stopped
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id); // cleanup when running changes or on unmount
  }, [running]);

  return (
    <div>
      <p className="big">{seconds}s</p>
      <div className="row">
        <button onClick={() => setRunning(true)} disabled={running}>Start</button>
        <button onClick={() => setRunning(false)} disabled={!running}>Stop</button>
        <button onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button>
      </div>
    </div>
  );
}
