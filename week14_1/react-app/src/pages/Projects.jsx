import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { API, USERNAME } from '../config.js';

// TODO 2: language filter (All | JavaScript | CSS | Python); I added HTML
// because GitHub detects most of my repos as HTML
const LANGUAGES = ['All', 'JavaScript', 'CSS', 'Python', 'HTML'];

export default function Projects() {
  const { data: repos, loading, error } =
    useFetch(`${API}/users/${USERNAME}/repos?sort=updated&per_page=10`);
  const [lang, setLang] = useState('All');

  if (loading) return <p>⏳ Loading projects...</p>;
  if (error) return <p className="error">Could not load projects ({error}).</p>;

  const shown = repos.filter(r => lang === 'All' || r.language === lang);

  return (
    <div>
      <div className="row" role="group" aria-label="Filter by language">
        {LANGUAGES.map(l => (
          <button key={l} onClick={() => setLang(l)} disabled={l === lang}>{l}</button>
        ))}
      </div>
      <ul className="items">
        {shown.map(r => (
          <li key={r.id}>
            <Link to={`/projects/${r.name}`}><b>{r.name}</b></Link>{' '}
            <small>({r.language || 'no language'}) ★ {r.stargazers_count}</small>
            {r.description && <><br /><small>{r.description}</small></>}
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="small">No repositories in {lang}.</p>}
    </div>
  );
}
