import StudentProfileCard from './StudentProfileCard';

function App() {
  return (
    <div className="directory">
      <h1>Student Directory</h1>
      <p className="subtitle">Web Programming K0126_002 · Task 11-A</p>

      <div className="card-grid">
        {/* My card */}
        <StudentProfileCard
          name="Munkhbold Bilguun"
          studentId="202537630"
          major="Computer Science"
          year={2}
          gpa={2.5}
        />

        {/* My classmates */}
        <StudentProfileCard
          name="Mashbat Temuulen"
          studentId="202537735"
          major="Computer Science"
          year={2}
          gpa="—"
        />
        <StudentProfileCard
          name="Anhorgil"
          studentId="—"
          major="Computer Science"
          year={2}
          gpa="—"
        />
      </div>
    </div>
  );
}

export default App;
