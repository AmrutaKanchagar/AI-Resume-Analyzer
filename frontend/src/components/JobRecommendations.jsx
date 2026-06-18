import { FaChartLine } from 'react-icons/fa';

const scoreColor = (score) => {
  if (score < 50) return 'bg-red-500/12 text-red-600 border-red-200';
  if (score < 75) return 'bg-orange-500/10 text-orange-600 border-orange-200';
  return 'bg-emerald-500/10 text-emerald-600 border-emerald-200';
};

export default function JobRecommendations({ jobs }) {
  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Job Matching</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Recommended job roles</h3>
        </div>
        <div className="inline-flex items-center rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
              <FaChartLine className="mr-2" /> AI powered matching
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {job.role}
                </p>
                <h4 className="mt-3 text-xl font-semibold text-slate-900">{job.role}</h4>
              </div>
              <div className={`rounded-3xl px-3 py-2 text-sm font-semibold ${scoreColor(job.match_score)}`}>
                {job.match_score}%
              </div>
            </div>

            <p className="mt-4 text-slate-600">{job.why_this_role}</p>

            <div className="mt-5 rounded-3xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Skills to improve</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.required_skills_to_improve.map((skill, idx) => (
                  <span key={idx} className="tag-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
