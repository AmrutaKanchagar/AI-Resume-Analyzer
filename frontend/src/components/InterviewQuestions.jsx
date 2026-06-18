import { useState } from 'react';
import { FaClipboard } from 'react-icons/fa';

const tabs = [
  { id: 'technical', label: 'Technical' },
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'project', label: 'Project-Based' },
];

export default function InterviewQuestions({ questions, difficulty }) {
  const [activeTab, setActiveTab] = useState('technical');

  const currentQuestions =
    activeTab === 'technical'
      ? questions.technical_questions
      : activeTab === 'behavioral'
      ? questions.behavioral_questions
      : questions.project_based_questions;

  const copyQuestion = async (text) => {
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Interview prep</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Question generator</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
          Difficulty: {difficulty}
        </span>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab.id
                ? 'bg-brand text-white shadow-lg'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {currentQuestions && currentQuestions.length > 0 ? (
          currentQuestions.map((question, idx) => (
            <div key={idx} className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm text-slate-700">{question}</p>
                <button
                  type="button"
                  onClick={() => copyQuestion(question)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
                >
                  <FaClipboard /> Copy
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
            No questions available for this tab.
          </div>
        )}
      </div>
    </div>
  );
}
