import "./MissingSkills.css";

function MissingSkills() {
  const skills = ["React", "Node.js", "Git", "Docker"];

  return (
    <div className="missing-skills">
      <h2>Missing Skills</h2>

      <div className="skills-list">
        {skills.map((skill) => (
          <span key={skill} className="skill-chip">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MissingSkills;