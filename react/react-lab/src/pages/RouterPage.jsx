import { Link, useParams, useNavigate } from 'react-router-dom';

const products = [
  { id: 'laptop', name: 'Laptop', reviews: [1, 2] },
  { id: 'keyboard', name: 'Keyboard', reviews: [7] },
];

// Route: /products/:productId/reviews/:reviewId
export function ReviewDetail() {
  const { productId, reviewId } = useParams(); // values come from the URL
  return (
    <section className="box">
      <h2>Review #{reviewId}</h2>
      <p>Product: <strong>{productId}</strong></p>
      <p className="small">useParams() returned {JSON.stringify({ productId, reviewId })}</p>
      <Link to="/router">← Back</Link>
    </section>
  );
}

// Route: /success
export function Success() {
  return (
    <section className="box">
      <h2>✅ Success!</h2>
      <p>useNavigate() sent me here after the form was submitted.</p>
      <Link to="/router">← Back</Link>
    </section>
  );
}

function RouterPage() {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    navigate('/success'); // redirect in code, not with a link
  }

  return (
    <section>
      <h2>Week 13 — React Router</h2>

      <div className="box">
        <h3>Dynamic routes with useParams</h3>
        <ul>
          {products.map((p) =>
            p.reviews.map((r) => (
              <li key={p.id + r}>
                <Link to={`/products/${p.id}/reviews/${r}`}>{p.name} – review {r}</Link>
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="box">
        <h3>Redirect with useNavigate</h3>
        <form onSubmit={handleSubmit} className="row">
          <input aria-label="Your email" placeholder="your email" type="email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      <div className="box">
        <h3>Study guide answers (in my words)</h3>
        <ol>
          <li><code>&lt;Link to&gt;</code> changes the URL without reloading the page, so state stays. <code>&lt;a href&gt;</code> loads the whole page again from the server.</li>
          <li>For <code>/products/:productId/reviews/:reviewId</code>, <code>useParams()</code> gives both values as strings.</li>
          <li>After a form succeeds, <code>const navigate = useNavigate(); navigate('/success')</code> redirects.</li>
          <li><code>&lt;Outlet /&gt;</code> goes inside the layout. It is the spot where the child page renders. In this app the navbar and footer are in the layout and every page shows up in the Outlet.</li>
        </ol>
      </div>
    </section>
  );
}

export default RouterPage;
