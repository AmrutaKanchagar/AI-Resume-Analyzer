import { motion } from 'framer-motion';
import { FaMedal, FaTrophy } from 'react-icons/fa';

const medalStyles = ['bg-amber-200 text-amber-800', 'bg-slate-200 text-slate-800', 'bg-amber-100 text-amber-900'];

export default function RankingBoard({ rankings }) {
  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume ranking</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Candidate leaderboard</h3>
        </div>
        <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
          Top ranked profile
        </div>
      </div>

      <div className="space-y-4">
        {rankings.map((item, index) => (
          <motion.div
            key={item.candidate_id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">Candidate {item.candidate_id}</p>
                <h4 className="mt-2 text-xl font-semibold text-slate-900">Score {item.score}%</h4>
              </div>
              <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${medalStyles[index] || 'bg-slate-100 text-slate-700'}`}>
                {index === 0 ? <FaTrophy /> : <FaMedal />}
                {['1st', '2nd', '3rd'][index] || `${index + 1}th`}
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4 text-slate-700">
                <p className="text-sm font-semibold text-slate-900">Strengths</p>
                <p className="mt-2 text-sm">{item.strength_reason}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4 text-slate-700">
                <p className="text-sm font-semibold text-slate-900">Weaknesses</p>
                <p className="mt-2 text-sm">{item.weakness_reason}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {rankings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 rounded-[28px] border border-slate-200 bg-gradient-to-r from-brand/10 via-sky-50 to-teal-50 p-5 text-slate-700"
        >
          <p className="font-semibold text-slate-900">Top candidate spotlight</p>
          <p className="mt-2 text-sm">The top-ranked candidate shows the strongest resume fit for the selected role.</p>
        </motion.div>
      )}
    </div>
  );
}
