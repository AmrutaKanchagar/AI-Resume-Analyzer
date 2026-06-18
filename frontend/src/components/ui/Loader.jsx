import { motion } from 'framer-motion';

export default function Loader({ label = 'Loading...' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center justify-center gap-3 rounded-[28px] border border-slate-200 bg-white/90 p-6 shadow-sm"
    >
      <motion.div
        className="h-4 w-4 rounded-full bg-brand"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <span className="text-sm text-slate-600">{label}</span>
    </motion.div>
  );
}
