import { FaBullseye, FaLightbulb, FaShieldAlt, FaTools, FaRegSmile, FaExclamationTriangle } from 'react-icons/fa';

const ScoreBadge = ({ score }) => {
  let colorClass = 'score-badge score-green';
  if (score < 50) colorClass = 'score-badge score-red';
  else if (score < 75) colorClass = 'score-badge score-orange';

  return <div className={colorClass}>{score}</div>;
};

const ListCard = ({ title, icon, items, emptyMessage }) => (
  <div className="analysis-card">
    <div className="card-header">
      {icon}
      <h3>{title}</h3>
    </div>
    <div className="card-content">
      {items && items.length ? (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="empty-message">{emptyMessage}</p>
      )}
    </div>
  </div>
);

export default function AnalysisCards({ analysis }) {
  return (
    <section className="panel analysis-panel">
      <div className="panel-heading">
        <div>
          <h2>AI Analysis Results</h2>
          <p>Insights from your resume are displayed below in an easy-to-read layout.</p>
        </div>
        <div className="ats-score-card">
          <div className="score-header">
            <FaBullseye size={20} />
            <span>ATS Score</span>
          </div>
          <ScoreBadge score={analysis.ats_score ?? 0} />
        </div>
      </div>

      <div className="cards-grid">
        <div className="analysis-card wide-card">
          <div className="card-header">
            <FaRegSmile size={20} />
            <h3>Summary</h3>
          </div>
          <div className="card-content">
            <p>{analysis.summary || 'No summary generated yet.'}</p>
          </div>
        </div>

        <div className="analysis-card">
          <div className="card-header">
            <FaTools size={20} />
            <h3>Skills</h3>
          </div>
          <div className="card-content skill-tags">
            {analysis.skills && analysis.skills.length ? (
              analysis.skills.map((skill, index) => (
                <span className="skill-pill" key={index}>
                  {skill}
                </span>
              ))
            ) : (
              <p className="empty-message">No skills detected.</p>
            )}
          </div>
        </div>

        <ListCard
          title="Strengths"
          icon={<FaShieldAlt size={20} />}
          items={analysis.strengths}
          emptyMessage="No strengths provided."
        />

        <ListCard
          title="Weaknesses"
          icon={<FaExclamationTriangle size={20} />}
          items={analysis.weaknesses}
          emptyMessage="No weaknesses provided."
        />

        <ListCard
          title="Improvement Suggestions"
          icon={<FaLightbulb size={20} />}
          items={analysis.improvement_suggestions}
          emptyMessage="No suggestions available."
        />
      </div>
    </section>
  );
}
