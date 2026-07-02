import "./Hero.css";
import { useState } from "react";

import UploadBox from "../UploadBox/UploadBox";
import JobRoleInput from "../JobRoleInput/JobRoleInput";
import AnalyzeButton from "../AnalyzeButton/AnalyzeButton";

function Hero({ onAnalyze }) {
  const [isFileUploaded, setIsFileUploaded] = useState(false);

  return (
    <section className="hero">

      <h1>Analyze. Improve. Get Hired.</h1>

      <p className="hero-text">
        Upload your resume and get an ATS score, AI suggestions,
        and personalized feedback.
      </p>

      <UploadBox onFileUpload={setIsFileUploaded} />

      <JobRoleInput />

      <AnalyzeButton  isFileUploaded={isFileUploaded}onAnalyze={onAnalyze}/>
    </section>
  );
}

export default Hero;