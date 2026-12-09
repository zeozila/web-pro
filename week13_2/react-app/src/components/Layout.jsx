import { NavLink, Outlet } from 'react-router-dom';

// NavBar + Footer shared by every page; the page itself renders in <Outlet />
export default function Layout() {
  const link = ({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', marginRight: 16 });
  return (
    <div className="box">
      <nav>
        <NavLink to="/" end style={link}>Home</NavLink>
        <NavLink to="/about" style={link}>About</NavLink>
        <NavLink to="/projects" style={link}>Projects</NavLink>
        <NavLink to="/contact" style={link}>Contact</NavLink>
      </nav>
      <hr />
      <main><Outlet /></main>
      <hr />
      <footer><small>© Munkhbold Bilguun, Web Programming K0126_002</small></footer>
    </div>
  );
}
