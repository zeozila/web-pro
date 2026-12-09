import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Exercise 3: after a successful submit go to /success and replace the
// history entry, so the Back button skips this form
export default function Contact() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Enter a valid email address');
      return;
    }
    navigate('/success', { replace: true });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h3>Contact</h3>
      <label htmlFor="email">Your email</label>
      <input id="email" value={email} onChange={e => { setEmail(e.target.value); setError(''); }} />
      {error && <p className="error">{error}</p>}
      <button type="submit">Send</button>
    </form>
  );
}
