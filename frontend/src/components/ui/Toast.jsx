import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ message, variant = 'success', onClose }) {
  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        transition={{ duration: 0.2 }}
        className={`fixed right-6 top-6 z-50 rounded-3xl px-5 py-4 text-sm shadow-xl ${
          variant === 'success' ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
        }`}
      >
        <div className="flex items-center justify-between gap-6">
          <span>{message}</span>
          <button type="button" onClick={onClose} className="font-bold">
            ×
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
