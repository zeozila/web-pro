import { useState } from 'react';

// Exercise 1: controlled textarea, max 200 chars
function BioField() {
  const [bio, setBio] = useState('');
  const MAX = 200;
  const remaining = MAX - bio.length;

  return (
    <div className="box">
      <h3>Exercise 1 · Live character counter</h3>
      <label htmlFor="bio">Short bio</label>
      <textarea
        id="bio"
        rows={4}
        value={bio}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        disabled={remaining === 0}
        placeholder="I'm a 2nd-year Computer Science student from Mongolia…"
      />
      <p className={remaining < 20 ? 'error' : 'small'}>{bio.length} / {MAX}</p>
      {remaining === 0 && (
        <button className="small-btn" onClick={() => setBio('')}>Clear</button>
      )}
    </div>
  );
}

// Exercise 2: one state object for the whole form + an errors object
const EMPTY = { name: '', email: '', message: '' };

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (form.message.trim().length < 10) errs.message = 'Message must be at least 10 characters';
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm(EMPTY);
    }
  }

  if (submitted) {
    return (
      <div className="box">
        <h3>Exercise 2 · Contact form</h3>
        <p>✅ Thank you! Your message was sent.</p>
        <button onClick={() => setSubmitted(false)}>Send another</button>
      </div>
    );
  }

  return (
    <form className="box" onSubmit={handleSubmit} noValidate>
      <h3>Exercise 2 · Contact form</h3>

      <label htmlFor="c-name">Name</label>
      <input id="c-name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
      {errors.name && <span className="error">{errors.name}</span>}

      <label htmlFor="c-email">Email</label>
      <input id="c-email" name="email" type="email" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} />
      {errors.email && <span className="error">{errors.email}</span>}

      <label htmlFor="c-msg">Message</label>
      <textarea id="c-msg" name="message" rows={3} value={form.message} onChange={handleChange} aria-invalid={!!errors.message} />
      {errors.message && <span className="error">{errors.message}</span>}

      <button type="submit">Send</button>
    </form>
  );
}

// Exercise 3: array of checked skills
const SKILLS = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Python'];

function SkillPicker() {
  const [selected, setSelected] = useState([]);

  function toggle(skill, checked) {
    setSelected((prev) => (checked ? [...prev, skill] : prev.filter((s) => s !== skill)));
  }

  return (
    <div className="box">
      <h3>Exercise 3 · Skills checklist</h3>
      <fieldset>
        <legend>Pick your top skills</legend>
        {SKILLS.map((skill) => (
          <label key={skill} className="check">
            <input
              type="checkbox"
              checked={selected.includes(skill)}
              onChange={(e) => toggle(skill, e.target.checked)}
            />
            {skill}
          </label>
        ))}
      </fieldset>
      <p>Selected: {selected.length}</p>
      {selected.length > 3 && <p className="error" role="alert">Please select at most 3 skills.</p>}
    </div>
  );
}

function FormsPage() {
  return (
    <section>
      <h2>Week 13 — React Forms</h2>
      <BioField />
      <ContactForm />
      <SkillPicker />
    </section>
  );
}

export default FormsPage;
