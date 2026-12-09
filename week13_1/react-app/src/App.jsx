import BioField from './components/BioField.jsx';
import ContactForm from './components/ContactForm.jsx';
import SkillPicker from './components/SkillPicker.jsx';
import ProfileEditor from './components/ProfileEditor.jsx';

export default function App() {
  return (
    <div>
      <section className="box">
        <h2>Exercise 1 · Live character counter</h2>
        <BioField />
      </section>

      <section className="box">
        <h2>Exercise 2 · Contact form with validation</h2>
        <ContactForm />
      </section>

      <section className="box">
        <h2>Exercise 3 · Skills checklist with counter</h2>
        <SkillPicker />
      </section>

      <section className="box">
        <h2>Homework · Student Profile Editor</h2>
        <ProfileEditor />
      </section>
    </div>
  );
}
