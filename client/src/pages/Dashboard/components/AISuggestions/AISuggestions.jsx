import "./AISuggestions.css";

function AISuggestions() {
  const suggestions = [
    "Add more project achievements with numbers.",
    "Include GitHub and LinkedIn profile links.",
    "Improve your professional summary.",
    "Mention relevant certifications."
  ];

  return (
    <div className="ai-suggestions">
      <h2>AI Suggestions</h2>

      <ul>
        {suggestions.map((item) => (
          <li key={item}>💡 {item}</li>
        ))}
      </ul>
    </div>
  );
}

export default AISuggestions;