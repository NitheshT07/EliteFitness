import { motion } from 'motion/react';

export default function WhatsAppButton() {
  const phoneNumber = '919902372266'; // Format: country code + number without spaces
  const message = 'Hi! I would like to know more about Elite Fitness membership plans.';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#0B0E14] border border-[#0ea5ff]/30 rounded-2xl flex items-center justify-center shadow-[0_10px_30px_rgba(0,163,255,0.3)] hover:shadow-[#0ea5ff]/50 transition-all duration-300 group overflow-hidden"
      aria-label="Contact on WhatsApp"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0ea5ff]/20 to-transparent group-hover:from-[#0ea5ff]/40 transition-colors duration-500"></div>

      {/* Pulse Effect */}
      <span className="absolute inline-flex h-full w-full rounded-2xl bg-[#0ea5ff]/20 opacity-75 animate-ping pointer-events-none"></span>

      {/* WhatsApp Icon */}
      <svg
        className="w-7 h-7 text-[#0ea5ff] group-hover:text-white relative z-10 transition-colors duration-300"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
      </svg>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-4 hidden group-hover:block translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <div className="bg-[#0d131f] border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-xl whitespace-nowrap shadow-2xl">
          Direct Line
          <div className="absolute top-full right-6 w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-6 border-t-[#0d131f]"></div>
        </div>
      </div>
    </motion.button>
  );
}
