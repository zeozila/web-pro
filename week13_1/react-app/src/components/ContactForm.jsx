import { useState } from 'react';

const EMPTY = { name: '', email: '', message: '' };

// Exercise 2: validate all three fields on submit, show the error next to each
// field, then show a thank-you message and reset the form
export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sentTo, setSentTo] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    setErrors(p => ({ ...p, [name]: '' })); // clear this field's error while typing
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address';
    if (!form.message.trim()) errs.message = 'Message is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSentTo(form.name);
    setForm(EMPTY); // reset the form
  }

  if (sentTo) {
    return (
      <div>
        <p>Thank you, {sentTo}! We'll be in touch.</p>
        <button onClick={() => setSentTo('')}>Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="c-name">Name</label>
      <input id="c-name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
      {errors.name && <p className="error">{errors.name}</p>}

      <label htmlFor="c-email">Email</label>
      <input id="c-email" name="email" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} />
      {errors.email && <p className="error">{errors.email}</p>}

      <label htmlFor="c-message">Message</label>
      <textarea id="c-message" name="message" value={form.message} onChange={handleChange} rows={4} aria-invalid={!!errors.message} />
      {errors.message && <p className="error">{errors.message}</p>}

      <button type="submit">Send</button>
    </form>
  );
}
