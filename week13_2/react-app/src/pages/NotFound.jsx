import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div>
      <h3>404</h3>
      <p>This page does not exist. <Link to="/">Go home</Link></p>
    </div>
  );
}
