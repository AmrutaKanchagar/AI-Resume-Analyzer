import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaFilePdf, FaFileWord } from 'react-icons/fa';

const acceptedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

export default function DragDropUpload({ selectedFile, onFileSelect, onError }) {
  const inputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    if (!acceptedTypes.includes(file.type)) {
      onError('Invalid file. Please upload a PDF or DOCX resume.');
      return;
    }
    onFileSelect(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!acceptedTypes.includes(file.type)) {
      onError('Invalid file. Please upload a PDF or DOCX resume.');
      return;
    }
    onFileSelect(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className={`upload-box ${dragActive ? 'drag-active' : ''}`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      <div className="upload-content">
        <div className="upload-icon">
          <FaUpload size={24} />
        </div>
        <div>
          <p className="upload-title">Drag & drop your resume here</p>
          <p className="upload-text">Supported formats: PDF, DOCX</p>
          <button type="button" className="text-button" onClick={() => inputRef.current?.click()}>
            Browse files
          </button>
        </div>
      </div>

      {selectedFile && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="file-summary"
        >
          <div>
            <span className="file-label">Selected file</span>
            <p className="file-name">{selectedFile.name}</p>
          </div>
          <div className="file-icon">
            {selectedFile.name.endsWith('.pdf') ? <FaFilePdf size={24} /> : <FaFileWord size={24} />}
          </div>
        </motion.div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx"
        hidden
        onChange={handleFileChange}
      />
    </motion.div>
  );
}
