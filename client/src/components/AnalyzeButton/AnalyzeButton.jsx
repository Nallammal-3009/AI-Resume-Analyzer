import "./AnalyzeButton.css";
import { useState } from "react";

function AnalyzeButton({ isFileUploaded }) {

  const [loading, setLoading] = useState(false);

  const handleAnalyze = () => {

    setLoading(true);

    setTimeout(() => {

      alert("Resume Analysis Completed!");

      setLoading(false);

    },2000);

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