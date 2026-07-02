import "./AnalyzeButton.css";
import { useState } from "react";
function AnalyzeButton({ isFileUploaded, onAnalyze }) {
  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {

    setLoading(true);

        setTimeout(() => {
        onAnalyze();
        setLoading(false);
        }, 2000);
  };
  return (
    <button
      className="analyze-btn"
      disabled={!isFileUploaded || loading}
      onClick={handleAnalyze}
    >

      {loading ? "Analyzing..." : "Analyze Resume"}

    </button>

  );
}

export default AnalyzeButton;