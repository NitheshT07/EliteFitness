import { motion } from 'motion/react';
import Tilt from 'react-parallax-tilt';
import ParticleBackground from './ParticleBackground';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0E14]">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <ParticleBackground />
        <motion.div
          className="absolute top-1/4 -right-48 w-96 h-96 bg-[#0ea5ff]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-48 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Hero Content Grid (Matching Image Aesthetic) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center justify-center gap-12">

        {/* Left Side: Large Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6 text-left"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block px-6 py-2 bg-[#0ea5ff]/10 border border-[#0ea5ff]/30 backdrop-blur-md rounded-full mb-2"
          >
            <span className="text-[#0ea5ff] font-semibold tracking-widest text-xs uppercase">Hydrate & Train</span>
          </motion.div>

          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#0ea5ff]/70"></span>
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#8dd4ff] font-semibold">Cinematic Training Experience</span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-[6.5rem] font-black text-white leading-[0.9] tracking-tight">
            Build Your
            <span className="block text-[#0ea5ff] drop-shadow-[0_0_24px_rgba(0,163,255,0.35)]">Perfect Body</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300/90 max-w-xl font-light leading-relaxed">
            Train smarter with elite coaching, precision programs, and recovery-focused routines built to transform your performance and physique.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <button
              onClick={scrollToContact}
              className="group relative px-10 py-4 bg-[#0ea5ff] text-white rounded-full font-black text-lg overflow-hidden shadow-xl shadow-[#0ea5ff]/35 hover:shadow-[#0ea5ff]/55 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
            >
              <span className="relative z-10 uppercase text-sm tracking-wider">Join Now</span>
            </button>

            <button
              onClick={scrollToServices}
              className="px-9 py-4 rounded-full border border-white/15 bg-white/5 text-white font-bold text-sm uppercase tracking-[0.12em] hover:border-[#0ea5ff]/60 hover:bg-[#0ea5ff]/10 transition-all duration-300"
            >
              View Programs
            </button>
          </div>

          <div className="pt-2 grid grid-cols-3 gap-3 max-w-xl">
            {[
              { value: '10K+', label: 'Members' },
              { value: '24/7', label: 'Support' },
              { value: '98%', label: 'Goal Success' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-xl font-black text-white leading-none">{item.value}</p>
                <p className="text-[10px] text-[#8dd4ff] uppercase tracking-[0.2em] mt-2">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: 3D Image Card */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center mt-10 md:mt-0"
        >
          <Tilt
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            transitionSpeed={1500}
            scale={1.05}
            gyroscope={true}
            className="rounded-3xl shadow-2xl"
          >
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.55)] bg-[#0d131f]">
              <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-[#0ea5ff]/20 to-transparent z-10 pointer-events-none" />
              <div className="absolute top-5 left-5 z-20 px-4 py-1.5 rounded-full border border-[#0ea5ff]/30 bg-[#0ea5ff]/10 backdrop-blur-md text-[10px] tracking-[0.2em] uppercase text-[#9fdcff] font-bold">
                Premium Zone
              </div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop"
                alt="Muscular Athlete"
                className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0B0E14] to-transparent z-10" />
            </div>
          </Tilt>
        </motion.div>

      </div>
    </section>
  );
}