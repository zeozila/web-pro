import { Link, useParams, useNavigate } from 'react-router-dom';
import { projects } from '../data.js';

export default function ProjectDetail() {
  const { id } = useParams(); // from /projects/:id
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) return <p>Project not found. <Link to="/projects">All projects</Link></p>;

  return (
    <article>
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <p>Tech: {project.tech}</p>
      <p><a href={project.url}>Open the project</a></p>
      <button onClick={() => navigate(-1)}>← Back</button>
    </article>
  );
}
