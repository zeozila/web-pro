import { useState, useRef, useEffect } from 'react';

const MAJORS = ['Computer Engineering', 'Software', 'Artificial Intelligence', 'Design'];

// Homework: Student Profile Editor (from 10-ProfileEditorStarter.jsx)
// TODO 1 ✓ validate on submit: all required, studentId exactly 10 digits, bio < 200 chars
// TODO 2 ✓ on submit, show a "Profile Preview" card with all entered data
// TODO 3 ✓ profile photo preview (URL.createObjectURL on the chosen file)
// TODO 4 ✓ skills as tags: Enter to add, x to remove (array in state)
export default function ProfileEditor() {
  const [form, setForm] = useState({
    name: '', studentId: '', major: MAJORS[0], year: '1', bio: ''
  });
  const fileRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [errors, setErrors] = useState({});
  const [preview, setPreview] = useState(null);

  // free the old object URL when it changes or when the component unmounts
  useEffect(() => {
    return () => { if (photoUrl) URL.revokeObjectURL(photoUrl); };
  }, [photoUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  // TODO 3
  const handleFile = () => {
    const file = fileRef.current.files[0];
    setFileName(file?.name || '');
    setPhotoUrl(file ? URL.createObjectURL(file) : '');
  };

  // TODO 4
  const handleSkillKey = (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault(); // Enter must not submit the whole form
    const skill = skillInput.trim();
    if (skill && !skills.includes(skill)) setSkills([...skills, skill]);
    setSkillInput('');
  };
  const removeSkill = (skill) => setSkills(skills.filter(s => s !== skill));

  // TODO 1
  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.studentId.trim()) e.studentId = 'Student ID is required';
    else if (!/^\d{10}$/.test(form.studentId)) e.studentId = 'Student ID must be exactly 10 digits';
    if (!form.major) e.major = 'Major is required';
    if (!form.year) e.year = 'Year is required';
    if (!form.bio.trim()) e.bio = 'Bio is required';
    else if (form.bio.length >= 200) e.bio = 'Bio must be less than 200 characters';
    return e;
  };

  // TODO 2
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setPreview(null);
      return;
    }
    setPreview({ ...form, skills: [...skills], photoUrl, fileName });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate>
        <p>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" aria-label="Name" />
          {errors.name && <span className="error">{errors.name}</span>}
        </p>
        <p>
          <input name="studentId" value={form.studentId} onChange={handleChange}
                 placeholder="Student ID (10 digits)" aria-label="Student ID" inputMode="numeric" />
          {errors.studentId && <span className="error">{errors.studentId}</span>}
        </p>
        <p>
          <select name="major" value={form.major} onChange={handleChange} aria-label="Major">
            {MAJORS.map(m => <option key={m}>{m}</option>)}
          </select>
          {errors.major && <span className="error">{errors.major}</span>}
        </p>
        <p>Year: {['1', '2', '3', '4'].map(y => (
          <label key={y} className="check"><input type="radio" name="year" value={y}
                 checked={form.year === y} onChange={handleChange} /> {y} </label>
        ))}
          {errors.year && <span className="error">{errors.year}</span>}
        </p>
        <p>
          <textarea name="bio" value={form.bio} onChange={handleChange} rows={3} placeholder="Bio" aria-label="Bio" />
          <br /><span style={{ color: form.bio.length >= 200 ? 'red' : 'gray' }}>{form.bio.length} / 200 characters</span>
          {errors.bio && <span className="error">{errors.bio}</span>}
        </p>
        <p>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleFile} aria-label="Profile photo" />
          {fileName && <span> {fileName}</span>}
        </p>
        {photoUrl && (
          <img src={photoUrl} alt="Preview of the chosen profile photo" width="96" height="96"
               style={{ objectFit: 'cover', borderRadius: '50%' }} />
        )}
        <p>
          <input value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={handleSkillKey}
                 placeholder="Add a skill and press Enter" aria-label="Add a skill" />
        </p>
        <p>
          {skills.map(skill => (
            <span key={skill} className="note note-info" style={{ display: 'inline-block', marginRight: 6 }}>
              {skill}
              <button type="button" className="small-btn" aria-label={'Remove ' + skill}
                      onClick={() => removeSkill(skill)}>x</button>
            </span>
          ))}
        </p>
        <button>Save profile</button>
      </form>

      {preview && (
        <div className="box" style={{ background: '#f0f4ff' }}>
          <h3>Profile Preview</h3>
          <div className="profile">
            {preview.photoUrl && (
              <img src={preview.photoUrl} alt={preview.name} width="80" height="80" style={{ objectFit: 'cover' }} />
            )}
            <div>
              <h3>{preview.name}</h3>
              <p>Student ID: {preview.studentId}</p>
              <p>{preview.major}, Year {preview.year}</p>
            </div>
          </div>
          <p>{preview.bio}</p>
          <p><strong>Skills:</strong> {preview.skills.length ? preview.skills.join(', ') : 'none added'}</p>
          {preview.fileName && <p className="small">Photo: {preview.fileName}</p>}
        </div>
      )}
    </div>
  );
}
