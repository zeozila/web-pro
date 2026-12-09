import { Link } from 'react-router-dom';

export default function Success() {
  return (
    <div>
      <h3>✅ Sent!</h3>
      <p>Press the browser's Back button: it skips the form because of <code>replace: true</code>.</p>
      <Link to="/">Go home</Link>
    </div>
  );
}
