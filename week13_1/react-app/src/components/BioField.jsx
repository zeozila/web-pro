import { useState } from 'react';

// Exercise 1: controlled textarea, max 200 characters,
// live "X / 200" counter, disabled when the limit is reached
export default function BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;

  return (
    <div>
      <textarea
        value={bio}
        onChange={e => setBio(e.target.value.slice(0, MAX))}
        rows={4}
        placeholder="Your bio"
        aria-label="Bio"
        disabled={remaining === 0}
      />
      <p style={{ color: remaining < 20 ? 'red' : 'gray', fontSize: 13 }}>
        {bio.length} / {MAX}
      </p>
      {remaining === 0 && (
        <button type="button" onClick={() => setBio('')}>Clear and start again</button>
      )}
    </div>
  );
}
