import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 2.5 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[999] bg-[#0B0E14] flex items-center justify-center"
    >
      <div className="text-center">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, type: 'spring', stiffness: 200, damping: 20 }}
          className="mb-10"
        >
          <div className="w-24 h-24 mx-auto bg-[#0ea5ff] rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(0,163,255,0.4)]">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </motion.div>

        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h1 className="text-5xl font-black text-white tracking-tighter mb-2">
            Elite <span className="text-[#0ea5ff]">Fitness</span>
          </h1>
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em]">Calibrating Evolution</p>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="relative w-48 h-1 bg-white/5 rounded-full mx-auto mt-12 overflow-hidden border border-white/5">
          <motion.div
            className="absolute inset-y-0 left-0 bg-[#0ea5ff] shadow-[0_0_15px_rgba(0,163,255,0.8)]"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}
