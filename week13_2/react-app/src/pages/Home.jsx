import { projects } from '../data.js';

export default function Home() {
  const techs = new Set(projects.map(p => p.tech));
  return (
    <div>
      <h3>Hi, I'm Bilguun</h3>
      <div className="row" style={{ gap: 28 }}>
        <div><b className="big">{projects.length}</b><br />projects</div>
        <div><b className="big">{techs.size}</b><br />technologies</div>
        <div><b className="big">2</b><br />years at Gachon</div>
      </div>
    </div>
  );
}
