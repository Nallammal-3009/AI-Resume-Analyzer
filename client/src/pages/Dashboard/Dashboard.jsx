import "./Dashboard.css";
import ScoreCard from "./components/ScoreCard/ScoreCard";
import MissingSkills from "./components/MissingSkills/MissingSkills";
import ResumeStrength from "./components/ResumeStrength/ResumeStrength";
import AISuggestions from "./components/AISuggestions/AISuggestions";
function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Resume Analysis Report</h1>

      <ScoreCard score={89} />
      <MissingSkills />
      <ResumeStrength />
      <AISuggestions />
    </div>
  );
}

export default Dashboard;