import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data.js';

export default function Projects() {
  const [tech, setTech] = useState('All');
  const techs = ['All', ...new Set(projects.map(p => p.tech))];
  const shown = projects.filter(p => tech === 'All' || p.tech === tech);

  return (
    <div>
      <h3>Projects</h3>
      <div className="row">
        {techs.map(t => (
          <button key={t} onClick={() => setTech(t)} disabled={t === tech}>{t}</button>
        ))}
      </div>
      <ul className="items">
        {shown.map(p => (
          <li key={p.id}>
            <Link to={`/projects/${p.id}`}><b>{p.title}</b></Link> <small>({p.tech})</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
