import AtsScoreCard from './AtsScoreCard';

export default function Dashboard({ analysis }) {
  return (
    <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
      <AtsScoreCard score={analysis.ats_score} />

      <div className="grid gap-6">
        <div className="glass-card p-6 sm:p-8">
          <div className="section-heading mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Profile insights</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900">Skills & personality</h3>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Technical skills</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {analysis.skills?.technical_skills?.length ? (
                  analysis.skills.technical_skills.map((skill, idx) => (
                    <span key={idx} className="tag-pill">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No technical skills listed.</p>
                )}
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Tools</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {analysis.skills?.tools?.length ? (
                  analysis.skills.tools.map((tool, idx) => (
                    <span key={idx} className="tag-pill">
                      {tool}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No tools information.</p>
                )}
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Soft skills</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {analysis.skills?.soft_skills?.length ? (
                  analysis.skills.soft_skills.map((skill, idx) => (
                    <span key={idx} className="tag-pill">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No soft skills extracted.</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card p-6 sm:p-8">
            <div className="section-heading mb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Strengths</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">What the candidate does well</h3>
              </div>
            </div>
            <ul className="space-y-3 text-slate-700">
              {analysis.strengths?.length ? (
                analysis.strengths.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-slate-500">No strengths identified yet.</li>
              )}
            </ul>
          </div>
          <div className="glass-card p-6 sm:p-8">
            <div className="section-heading mb-5">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Weaknesses</p>
                <h3 className="mt-2 text-xl font-semibold text-slate-900">Areas to improve</h3>
              </div>
            </div>
            <ul className="space-y-3 text-slate-700">
              {analysis.weaknesses?.length ? (
                analysis.weaknesses.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span>{item}</span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-slate-500">No weaknesses detected.</li>
              )}
            </ul>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8">
          <div className="section-heading mb-5">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Improvement suggestions</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">Next steps</h3>
            </div>
          </div>
          <div className="grid gap-4">
            {analysis.improvement_suggestions?.length ? (
              analysis.improvement_suggestions.map((suggestion, index) => (
                <div key={index} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-slate-700">{suggestion}</p>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-slate-500">
                No improvement suggestions available.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
