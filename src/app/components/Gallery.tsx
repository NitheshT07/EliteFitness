import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { ImageWithFallback } from './figma/ImageWithFallback';

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1758448756350-3d0eec02ba37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBneW0lMjBpbnRlcmlvciUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzQ2ODc5Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Luxury Gym Interior',
  },
  {
    url: 'https://images.unsplash.com/photo-1710746904729-f3ad9f682bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjBkdW1iYmVsbHMlMjByYWNrfGVufDF8fHx8MTc3NDY4ODU5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Dumbbells Equipment',
  },
  {
    url: 'https://images.unsplash.com/photo-1772450014137-95f86c9432c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9zc2ZpdCUyMHRyYWluaW5nJTIwZmFjaWxpdHl8ZW58MXx8fHwxNzc0Njg4NDU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Training Facility',
  },
  {
    url: 'https://images.unsplash.com/photo-1738524108153-cd854eeb46f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbCUyMHRyYWluZXIlMjB3b3Jrb3V0JTIwc2Vzc2lvbnxlbnwxfHx8fDE3NzQ2ODg0NTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Personal Training',
  },
  {
    url: 'https://images.unsplash.com/photo-1740895307920-0ba63bffc1c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwc3R1ZGlvJTIwaW50ZXJpb3IlMjBsaWdodHN8ZW58MXx8fHwxNzc0Njg4NTk3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Fitness Studio',
  },
  {
    url: 'https://images.unsplash.com/photo-1772206605293-3fadeaa944e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXRuZXNzJTIwY2xhc3MlMjBncm91cCUyMGV4ZXJjaXNlfGVufDF8fHx8MTc3NDY4ODQ1NXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Group Classes',
  },
];

export default function Gallery() {
  const [inView, setInView] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('gallery');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedImage]);

  return (
    <section id="gallery" className="relative py-32 bg-[#0B0E14]">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#0ea5ff]/5 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-[#0ea5ff]/10 border border-[#0ea5ff]/20 backdrop-blur-md rounded-full mb-6">
            <span className="text-[#0ea5ff] font-bold tracking-widest text-xs uppercase">Visual Tour</span>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#0ea5ff]/70"></span>
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#9ecfff] font-semibold">Elite Performance Zone</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#0ea5ff]/70"></span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-5 tracking-tight leading-[0.95]">
            Inside Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#7dd8ff] via-[#0ea5ff] to-[#33b9ff] drop-shadow-[0_0_24px_rgba(0,163,255,0.35)]">
              Facility
            </span>
          </h2>

          <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Explore a precision-built training environment with high-performance equipment, recovery-ready zones, and immersive lighting engineered for focus.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-10">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Tilt
                tiltMaxAngleX={15}
                tiltMaxAngleY={15}
                perspective={1000}
                transitionSpeed={1500}
                scale={1.05}
                gyroscope={true}
              >
                <div
                  className="relative group cursor-pointer overflow-hidden rounded-[2rem] aspect-square bg-[#0d131f] border border-[#0ea5ff]/40 shadow-[0_0_0_1px_rgba(0,163,255,0.15),0_25px_60px_rgba(0,0,0,0.6)] hover:border-[#0ea5ff]/70 transition-all duration-500"
                  onClick={() => setSelectedImage(index)}
                >
                  <ImageWithFallback
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover grayscale-[0.35] opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                  />
                  {/* Persistent Cinematic Overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#03060d] via-[#03060d]/90 to-transparent"></div>

                  {/* Title and Action */}
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
                    <div className="translate-y-0 group-hover:-translate-y-1 transition-transform duration-500">
                      <h3 className="text-white font-black text-3xl md:text-4xl tracking-tight mb-2 drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                        {image.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[#0ea5ff]">
                        <span className="text-xs font-black uppercase tracking-[0.16em]">Enlarge View</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#0B0E14]/95 backdrop-blur-2xl flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white/5 hover:bg-[#0ea5ff]/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Navigation */}
          {selectedImage > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage - 1);
              }}
              className="absolute left-8 w-14 h-14 rounded-full bg-white/5 hover:bg-[#0ea5ff]/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {selectedImage < galleryImages.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(selectedImage + 1);
              }}
              className="absolute right-8 w-14 h-14 rounded-full bg-white/5 hover:bg-[#0ea5ff]/20 text-white flex items-center justify-center transition-all duration-300 hover:scale-110 border border-white/10"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={galleryImages[selectedImage].url}
              alt={galleryImages[selectedImage].title}
              className="w-full h-auto rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,163,255,0.3)] border border-white/10"
            />
            <p className="text-white text-center mt-8 text-3xl font-black tracking-tight">
              {galleryImages[selectedImage].title}
            </p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}