import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  const st = ({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', marginRight: 16 });
  return (
    <div className="box">
      <nav>
        <NavLink to="/" end style={st}>About</NavLink>
        <NavLink to="/projects" style={st}>Projects</NavLink>
      </nav>
      <hr />
      <Outlet />
    </div>
  );
}
