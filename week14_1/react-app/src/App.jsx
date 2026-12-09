import { Routes, Route } from 'react-router-dom';
import PostDetail from './components/PostDetail.jsx';
import Layout from './components/Layout.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <div>
      <section className="box">
        <h2>Exercise 2 · Fetch post #1 when the component mounts</h2>
        <PostDetail />
      </section>

      <h2 style={{ marginTop: 28 }}>Homework · GitHub-powered portfolio</h2>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <p className="small">
        TODO 1 ✓ useFetch moved to src/hooks/useFetch.js · TODO 2 ✓ language filter ·
        TODO 3 ✓ /projects/:name with the last 3 commits · TODO 4 ✓ About page from my GitHub profile
      </p>
    </div>
  );
}
