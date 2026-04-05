import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Tilt from 'react-parallax-tilt';
import { ImageWithFallback } from './figma/ImageWithFallback';

const services = [
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Strength Training',
    description: 'Build muscle mass and increase power with our expert-guided strength programs and premium equipment.',
    image: 'https://images.unsplash.com/photo-1656774950529-44a6153521ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlbmd0aCUyMHRyYWluaW5nJTIwYmFyYmVsbHxlbnwxfHx8fDE3NzQ2ODg0NTR8MA&ixlib=rb-4.1.0&q=80&w=800',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    title: 'Fat Loss Programs',
    description: 'Scientifically designed cardio and HIIT sessions to burn fat and achieve your dream physique.',
    image: 'https://images.unsplash.com/photo-1761971976282-b2bb051a5474?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBneW0lMjBjYXJkaW8lMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzc0NTkxMjM0fDA&ixlib=rb-4.1.0&q=80&w=800',
  },
  {
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Yoga & Flexibility',
    description: 'Improve mobility, reduce stress, and find balance with our specialized yoga and stretching classes.',
    image: 'https://images.unsplash.com/photo-1622587133988-70349a7942c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZpdG5lc3MlMjB5b2dhJTIwc3R1ZGlvfGVufDF8fHx8MTc3NDY4ODQ1M3ww&ixlib=rb-4.1.0&q=80&w=800',
  },
];

export default function Services() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('services');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="services" className="relative py-32 bg-[#0B0E14]">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-[#0ea5ff]/10 border border-[#0ea5ff]/20 backdrop-blur-md rounded-full mb-6">
            <span className="text-[#0ea5ff] font-bold tracking-widest text-xs uppercase">Premium Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            What We <span className="text-[#0ea5ff]">Offer</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Comprehensive fitness solutions tailored to your individual goals and body type.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                transitionSpeed={1000}
                scale={1.02}
                gyroscope={true}
                className="h-full"
              >
                <div className="group relative h-full rounded-[2rem] bg-[#0d131f] border border-white/5 overflow-hidden hover:border-[#0ea5ff]/30 transition-all duration-500 shadow-2xl">
                  {/* Image Section */}
                  <div className="relative h-60 overflow-hidden">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d131f] via-transparent to-transparent"></div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#0ea5ff] transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed font-light mb-8 group-hover:text-gray-300 transition-colors">
                      {service.description}
                    </p>

                    <div className="flex items-center gap-2 text-[#0ea5ff] text-xs font-bold uppercase tracking-widest cursor-pointer group/link">
                      <span>Learn More</span>
                      <svg className="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}