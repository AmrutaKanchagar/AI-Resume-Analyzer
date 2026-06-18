export default function ResumeViewer({ resumeText, loading }) {
  return (
    <section className="panel resume-panel">
      <div className="panel-heading">
        <div>
          <h2>Extracted Resume Text</h2>
          <p>Review the full parsed resume text before sending it to AI analysis.</p>
        </div>
      </div>
      <div className="resume-box">
        {loading ? (
          <div className="loader-block">Loading extracted text...</div>
        ) : resumeText ? (
          <pre>{resumeText}</pre>
        ) : (
          <div className="empty-state">Upload your resume to see the parsed text here.</div>
        )}
      </div>
    </section>
  );
}
