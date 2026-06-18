import { ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

const getColor = (score) => {
  if (score < 50) return '#ef4444';
  if (score < 75) return '#f97316';
  return '#22c55e';
};

export default function AtsScoreCard({ score }) {
  const value = Math.min(Math.max(score, 0), 100);
  const color = getColor(value);
  const data = [{ name: 'ATS Score', value }];

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">ATS Score</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Resume health</h3>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-500">Quality</p>
          <p className="mt-1 text-3xl font-bold" style={{ color }}>
            {value}%
          </p>
        </div>
      </div>

      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" data={data} startAngle={180} endAngle={0}>
            <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={20} fill={color} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
