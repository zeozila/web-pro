import { useState } from 'react';
import TitleEditor from './components/TitleEditor.jsx';
import UserProfile from './components/UserProfile.jsx';
import Stopwatch from './components/Stopwatch.jsx';

export default function App() {
  // lets me unmount TitleEditor to see its cleanup run
  const [showEditor, setShowEditor] = useState(true);

  return (
    <div>
      <section className="box">
        <h2>Exercise 1 · Page title sync</h2>
        <p className="small">Type, then look at the browser tab. Click “Unmount” and the title goes back to “WebPro”.</p>
        {showEditor && <TitleEditor />}
        <button onClick={() => setShowEditor(s => !s)}>
          {showEditor ? 'Unmount the editor' : 'Mount the editor again'}
        </button>
      </section>

      <section className="box">
        <h2>Exercise 2 · Fetch a user from an API</h2>
        <UserProfile />
      </section>

      <section className="box">
        <h2>Exercise 3 · Stopwatch with cleanup</h2>
        <Stopwatch />
      </section>
    </div>
  );
}
