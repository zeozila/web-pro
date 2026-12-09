import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { API, USERNAME } from '../config.js';

// TODO 3: /projects/:name detail page with the last 3 commits
export default function ProjectDetail() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { data: repo, loading, error } = useFetch(`${API}/repos/${USERNAME}/${name}`);
  const commits = useFetch(`${API}/repos/${USERNAME}/${name}/commits?per_page=3`);

  if (loading) return <p>⏳ Loading {name}...</p>;
  if (error) return <p className="error">Project not found ({error}). <button onClick={() => navigate(-1)}>Back</button></p>;

  return (
    <article>
      <h3>{repo.name}</h3>
      <p>{repo.description || 'No description.'}</p>
      <p className="small">
        {repo.language || 'no language'} · ★ {repo.stargazers_count} · ⑂ {repo.forks_count} ·{' '}
        <a href={repo.html_url}>Open on GitHub</a>
      </p>
      <h4>Last 3 commits</h4>
      {commits.loading && <p>⏳ Loading commits...</p>}
      {commits.error && <p className="error">{commits.error}</p>}
      {commits.data && (
        <ul className="items">
          {commits.data.map(c => (
            <li key={c.sha}>
              <code>{c.sha.slice(0, 7)}</code> {c.commit.message.split('\n')[0]}{' '}
              <small>({new Date(c.commit.author.date).toLocaleDateString()})</small>
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => navigate(-1)}>← Back</button>
    </article>
  );
}
