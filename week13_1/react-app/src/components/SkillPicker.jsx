import { useState } from 'react';

const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

// Exercise 3: 6 skills as checkboxes, a live counter,
// and a warning when more than 3 are selected
export default function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected(prev => (checked ? [...prev, skill] : prev.filter(s => s !== skill)));
  }

  return (
    <div>
      <p>Selected: {selected.length} / 3</p>
      {selected.length > 3 && <p className="error" role="alert">Please select at most 3 skills.</p>}
      {SKILLS.map(skill => (
        <label key={skill} className="check">
          <input
            type="checkbox"
            checked={selected.includes(skill)}
            onChange={e => toggle(skill, e.target.checked)}
          />
          {skill}
        </label>
      ))}
    </div>
  );
}
