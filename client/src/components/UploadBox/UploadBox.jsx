import "./UploadBox.css";
import { useRef, useState } from "react";
function UploadBox({ onFileUpload }) {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
  const file = event.target.files[0];

  if (!file) return;

  if (file.type !== "application/pdf") {
    alert("Please upload a PDF file.");
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("File size should be less than 5MB.");
    return;
  }

  setFileName(file.name);
  onFileUpload(true);
};
  return (
    <section className="upload-box">
      <div className="upload-card">

        <div className="upload-icon">📄</div>

        <h2>Drag & Drop Your Resume</h2>

        <p>or</p>

        <button
          className="browse-btn"
          onClick={handleBrowseClick}
        >
          Browse Files
        </button>

        <input
          type="file"
          accept=".pdf"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
            {fileName ? (
            <div className="selected-file-card">
                <span>📄 {fileName}</span>
                <span className="success">✔ Ready</span>
            </div>
            ) : (
            <p className="file-info">
                Supported Format: PDF • Max Size: 5 MB
            </p>
            )}

        </div>
    </section>
  );
}

export default UploadBox;