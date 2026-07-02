import "./ResumeStrength.css";

function ResumeStrength() {
  const strengths = [
    "Strong project experience",
    "Relevant technical skills",
    "Well-structured resume",
    "Good education background",
  ];

  return (
    <div className="resume-strength">
      <h2>Resume Strengths</h2>

      <ul>
        {strengths.map((item) => (
          <li key={item}>✅ {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ResumeStrength;