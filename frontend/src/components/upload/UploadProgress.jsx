import { motion } from 'framer-motion';

export default function UploadProgress({ progress }) {
  return (
    <div className="mt-4 w-full rounded-3xl border border-slate-200 bg-slate-100 p-1">
      <motion.div
        className="h-3 rounded-3xl bg-gradient-to-r from-brand to-sky-500"
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      />
      <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
        <span>Uploading resume</span>
        <span>{progress}%</span>
      </div>
    </div>
  );
}
