import { Routes, Route, NavLink, Outlet, Link } from 'react-router-dom';
import Home from './pages/Home';
import PropsPage from './pages/PropsPage';
import StatePage from './pages/StatePage';
import EffectsPage from './pages/EffectsPage';
import FormsPage from './pages/FormsPage';
import RouterPage, { ReviewDetail, Success } from './pages/RouterPage';

// Layout: the navbar and footer stay, only the <Outlet /> part changes
function Layout() {
  return (
    <div className="lab">
      <header className="lab-header">
        <h1>⚛ React Lab</h1>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/props">Props</NavLink>
          <NavLink to="/state">useState</NavLink>
          <NavLink to="/effects">useEffect</NavLink>
          <NavLink to="/forms">Forms</NavLink>
          <NavLink to="/router">Router</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        Munkhbold Bilguun · 202537630 · <a href="../index.html">Back to portfolio</a>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <section className="box">
      <h2>404 – page not found</h2>
      <Link to="/">Go home</Link>
    </section>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="props" element={<PropsPage />} />
        <Route path="state" element={<StatePage />} />
        <Route path="effects" element={<EffectsPage />} />
        <Route path="forms" element={<FormsPage />} />
        <Route path="router" element={<RouterPage />} />
        <Route path="products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
        <Route path="success" element={<Success />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
