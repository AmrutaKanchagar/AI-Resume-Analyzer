import { useMemo } from 'react';
import { FaTrophy, FaSortAmountDown } from 'react-icons/fa';

const rankStyle = (rank) => {
  switch (rank) {
    case 1:
      return 'bg-amber-500/15 text-amber-700';
    case 2:
      return 'bg-slate-100 text-slate-800';
    case 3:
      return 'bg-slate-100 text-slate-800';
    default:
      return 'bg-slate-100 text-slate-700';
  }
};

export default function ResumeRanking({ ranking, sortOrder, onSortToggle }) {
  const sorted = useMemo(() => {
    return [...ranking].sort((a, b) => (sortOrder === 'desc' ? b.score - a.score : a.score - b.score));
  }, [ranking, sortOrder]);

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resume ranking</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Candidate comparison</h3>
        </div>
        <button
          type="button"
          onClick={onSortToggle}
          className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
        >
          <FaSortAmountDown /> Sort by score
        </button>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white/90">
        <table className="min-w-full border-separate border-spacing-0 text-left">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-6 py-4">Candidate</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Strength</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item, index) => (
              <tr key={item.candidate_id} className="border-t border-slate-200">
                <td className="px-6 py-5 font-semibold text-slate-900">Candidate {item.candidate_id}</td>
                <td className="px-6 py-5 text-slate-700">{item.score}%</td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${rankStyle(index + 1)}`}>
                    <FaTrophy className={index === 0 ? 'text-amber-600' : 'text-slate-500'} />
                    {index + 1}{index === 0 ? 'st' : index === 1 ? 'nd' : index === 2 ? 'rd' : 'th'}
                  </span>
                </td>
                <td className="px-6 py-5 text-slate-600">{item.strength_reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
