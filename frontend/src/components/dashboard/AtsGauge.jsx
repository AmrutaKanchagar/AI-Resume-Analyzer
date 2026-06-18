import { motion, useSpring } from 'framer-motion';

const getColor = (score) => {
  if (score < 50) return '#f97316';
  if (score < 75) return '#22c55e';
  return '#14b8a6';
};

export default function AtsGauge({ score }) {
  const animatedScore = useSpring(score, { stiffness: 120, damping: 20 });
  const strokeColor = getColor(score);
  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="section-heading mb-5">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-slate-500">ATS score</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">Resume fit gauge</h3>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4">
        <div className="relative">
          <svg width="180" height="180" viewBox="0 0 180 180">
            <circle
              cx="90"
              cy="90"
              r={radius}
              stroke="#e2e8f0"
              strokeWidth="16"
              fill="transparent"
            />
            <motion.circle
              cx="90"
              cy="90"
              r={radius}
              stroke={strokeColor}
              strokeWidth="16"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
            />
          </svg>

          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <motion.span
              className="text-4xl font-semibold text-slate-900"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {score}%
            </motion.span>
            <p className="text-sm text-slate-500">ATS fit</p>
          </motion.div>
        </div>

        <div className="rounded-3xl bg-slate-50 p-4 text-center text-sm text-slate-600 shadow-sm">
          A higher score means stronger keyword match, structure, and relevance for recruiting systems.
        </div>
      </div>
    </div>
  );
}
