import { motion } from 'framer-motion';

export default function AnimatedCard({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={`rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </motion.div>
  );
}
