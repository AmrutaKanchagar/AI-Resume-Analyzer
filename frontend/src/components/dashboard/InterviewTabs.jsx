import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const tabs = [
  { id: 'technical', label: 'Technical' },
  { id: 'behavioral', label: 'Behavioral' },
  { id: 'project', label: 'Project-Based' },
];

export default function InterviewTabs({ questions, difficulty }) {
  const [activeTab, setActiveTab] = useState('technical');
  const currentQuestions =
    activeTab === 'technical'
      ? questions.technical_questions
      : activeTab === 'behavioral'
      ? questions.behavioral_questions
      : questions.project_based_questions;

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Interview prep</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">AI question generator</h3>
        </div>
        <motion.span
          className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Difficulty: {difficulty || 'Medium'}
        </motion.span>
      </div>

      <div className="mb-6 flex flex-wrap gap-3">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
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
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            {currentQuestions?.length ? (
              currentQuestions.map((question, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -3 }}
                  className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm text-slate-700">{question}</p>
                    <button
                      type="button"
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100"
                      onClick={() => navigator.clipboard.writeText(question)}
                    >
                      Copy
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="rounded-[28px] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                No questions available yet. Run the generator to see role-specific prompts.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
