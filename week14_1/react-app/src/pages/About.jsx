import useFetch from '../hooks/useFetch.js';
import { API, USERNAME } from '../config.js';

// TODO 4: About page from my GitHub profile (avatar, bio, followers)
export default function About() {
  const { data: u, loading, error } = useFetch(`${API}/users/${USERNAME}`);

  if (loading) return <p>⏳ Loading profile...</p>;
  if (error) return <p className="error">Could not load profile ({error}).</p>;

  return (
    <div className="profile">
      <img src={u.avatar_url} alt={`GitHub avatar of ${u.login}`} width="72" height="72" />
      <div>
        <h3>{u.name || u.login}</h3>
        <p>{u.bio || 'Computer Science student at Gachon University.'}</p>
        <p className="small">
          {u.followers} followers · {u.public_repos} public repos ·{' '}
          <a href={u.html_url}>github.com/{u.login}</a>
        </p>
      </div>
    </div>
  );
}
