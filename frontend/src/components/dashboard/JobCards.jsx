import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronDown, FaChevronRight } from 'react-icons/fa';

const variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function JobCards({ jobs }) {
  const [selectedId, setSelectedId] = useState(null);
  const [filterScore, setFilterScore] = useState(0);
  const [sortAscending, setSortAscending] = useState(false);

  const filteredJobs = useMemo(() => {
    const filtered = jobs.filter((job) => job.match_score >= filterScore);
    return filtered.sort((a, b) => (sortAscending ? a.match_score - b.match_score : b.match_score - a.match_score));
  }, [jobs, filterScore, sortAscending]);

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Job recommendations</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Interactive role matching</h3>
        </div>
        <button
          type="button"
          className="secondary-button"
          onClick={() => setSortAscending((current) => !current)}
        >
          Sort {sortAscending ? 'highest' : 'lowest'} first
        </button>
      </div>

      <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
        Filter matches above {filterScore}%
        <input
          type="range"
          min="0"
          max="100"
          value={filterScore}
          onChange={(event) => setFilterScore(Number(event.target.value))}
          className="mt-4 w-full accent-brand"
        />
      </div>

      <div className="grid gap-4">
        <AnimatePresence>
          {filteredJobs.map((job, index) => {
            const isOpen = selectedId === job.role;
            return (
              <motion.div
                key={job.role}
                layout
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={variants}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{job.role}</p>
                    <h4 className="mt-3 text-xl font-semibold text-slate-900">{job.role}</h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                      {job.match_score}%
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-slate-200 bg-slate-50 p-3 text-slate-700 transition hover:bg-slate-100"
                      onClick={() => setSelectedId(isOpen ? null : job.role)}
                    >
                      {isOpen ? <FaChevronDown /> : <FaChevronRight />}
                    </button>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl bg-slate-100 p-4">
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-sky-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${job.match_score}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-slate-600">Match strength based on your resume and role fit.</p>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <p className="font-semibold text-slate-900">Why this job?</p>
                      <p className="mt-3 text-slate-700">{job.why_this_role}</p>
                      <div className="mt-4 text-sm text-slate-500">Skills to improve:</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {job.required_skills_to_improve.map((skill, idx) => (
                          <span key={idx} className="tag-pill">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredJobs.length === 0 && (
        <div className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
          No job recommendations match the current filter. Try lowering the score threshold.
        </div>
      )}
    </div>
  );
}
