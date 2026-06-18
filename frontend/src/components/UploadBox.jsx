import { useRef, useState } from 'react';
import { FaUpload, FaFilePdf, FaFileWord } from 'react-icons/fa';

export default function UploadBox({ onFileSelect, selectedFile }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className={`upload-box ${dragActive ? 'drag-active' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="upload-content">
        <div className="upload-icon">
          <FaUpload size={26} />
        </div>
        <div>
          <p className="upload-title">Drag & drop your resume here</p>
          <p className="upload-text">Supported formats: PDF, DOCX</p>
          <button type="button" className="text-button" onClick={handleBrowseClick}>
            Browse files
          </button>
        </div>
      </div>

      {selectedFile && (
        <div className="file-summary">
          <div>
            <span className="file-label">Selected file</span>
            <p className="file-name">{selectedFile.name}</p>
          </div>
          <div className="file-icon">
            {selectedFile.name.endsWith('.pdf') ? <FaFilePdf size={24} /> : <FaFileWord size={24} />}
          </div>
        </div>
      )}

      <input
        type="file"
        accept=".pdf,.docx"
        hidden
        ref={fileInputRef}
        onChange={handleFileChange}
      />
    </div>
  );
}
