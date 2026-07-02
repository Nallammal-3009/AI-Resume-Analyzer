import "./LoadingScreen.css";

function LoadingScreen() {
  return (
    <div className="loading-screen">

      <div className="loader"></div>

      <h2>Analyzing Your Resume...</h2>

      <p>🤖 AI is checking your resume.</p>
      <p>📄 Extracting resume content...</p>
      <p>🎯 Matching with job role...</p>
      <p>📊 Calculating ATS score...</p>

    </div>
  );
}

export default LoadingScreen;