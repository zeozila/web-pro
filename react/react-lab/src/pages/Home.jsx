import { Link } from 'react-router-dom';

const topics = [
  { to: '/props', week: 'Week 11', title: 'Components & Props', text: 'ProfileCard, notification list, Card with children' },
  { to: '/state', week: 'Week 12', title: 'useState', text: 'Toggle, task list, lifted scoreboard' },
  { to: '/effects', week: 'Week 12', title: 'useEffect', text: 'Title sync, fetch a user, stopwatch' },
  { to: '/forms', week: 'Week 13', title: 'React Forms', text: 'Character counter, contact form, skills' },
  { to: '/router', week: 'Week 13', title: 'React Router', text: 'Link, useParams, useNavigate, Outlet' },
];

function Home() {
  return (
    <section>
      <p>All my React study guide exercises live in this one app. The menu at the top is React Router, so switching pages doesn't reload anything.</p>
      <div className="grid">
        {topics.map((t) => (
          <Link key={t.to} to={t.to} className="topic-card">
            <span className="tag">{t.week}</span>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Home;
