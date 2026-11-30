// Week 11 – Components & Props

// Exercise 1: avatarUrl has a default value if the parent doesn't pass it
function ProfileCard({ name, role, email, avatarUrl = 'https://picsum.photos/id/64/80/80' }) {
  return (
    <div className="profile">
      <img src={avatarUrl} alt={`Avatar of ${name}`} width="64" height="64" />
      <div>
        <h3>{name}</h3>
        <p>{role}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </div>
  );
}

// Exercise 2: conditional rendering by type
const notifications = [
  { id: 1, type: 'success', message: 'Week 7 forms homework pushed to GitHub' },
  { id: 2, type: 'warning', message: 'Final exam period starts December 8' },
  { id: 3, type: 'info', message: 'New lecture notes: React Router' },
];

function NotificationItem({ type, message }) {
  let icon = 'ℹ️';
  if (type === 'success') icon = '✅';
  else if (type === 'warning') icon = '⚠️';

  return (
    <li className={`note note-${type}`}>
      <span aria-hidden="true">{icon}</span> {message}
    </li>
  );
}

// Exercise 3: children = whatever I put between <Card> and </Card>
function Card({ title, children }) {
  return (
    <div className="box">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function PropsPage() {
  return (
    <section>
      <h2>Week 11 — Components &amp; Props</h2>

      <Card title="Exercise 1 · ProfileCard">
        <ProfileCard name="Munkhbold Bilguun" role="Computer Science student" email="bilguun@gachon.ac.kr" />
        <ProfileCard name="Temuulen" role="Classmate" email="temuulen@gachon.ac.kr" />
      </Card>

      <Card title="Exercise 2 · Notifications">
        <ul className="notes">
          {notifications.map((n) => (
            <NotificationItem key={n.id} type={n.type} message={n.message} />
          ))}
        </ul>
      </Card>

      <Card title="Exercise 3 · props.children">
        <p>This paragraph is the <code>children</code> of the Card.</p>
      </Card>
      <Card title="Another Card, different children">
        <ul>
          <li>Same component</li>
          <li>Different content inside</li>
        </ul>
      </Card>

      <p className="small">
        Graded Task 11-A (StudentProfileCard) is a separate Vite app: <a href="../week11/task11/">open it here</a>.
      </p>
    </section>
  );
}

export default PropsPage;
