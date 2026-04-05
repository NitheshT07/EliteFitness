import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Tilt from 'react-parallax-tilt';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Software Engineer',
    rating: 5,
    review: 'Very good gym with supportive trainers and a motivating atmosphere. The equipment is top-notch and the community is incredibly welcoming.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
  },
  {
    name: 'Priya Desai',
    role: 'Marketing Manager',
    rating: 5,
    review: 'Good place to workout and friendly environment. I\'ve seen amazing results in just 3 months. The trainers truly care about your progress.',
    image: 'https://images.unsplash.com/photo-1540558870477-e8c59bf88421?w=400',
  },
  {
    name: 'Arjun Patel',
    role: 'Entrepreneur',
    rating: 5,
    review: 'Quality results with promised fitness with daily workouts. The personalized training plans and nutrition guidance have transformed my lifestyle completely.',
    image: 'https://images.unsplash.com/photo-1576491742123-735882d4ca7e?w=400',
  },
];

export default function Testimonials() {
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

    const element = document.getElementById('testimonials');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="testimonials" className="relative py-32 bg-[#0B0E14] overflow-hidden">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-[#0ea5ff]/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-[#0ea5ff]/10 border border-[#0ea5ff]/20 backdrop-blur-md rounded-full mb-6">
            <span className="text-[#0ea5ff] font-bold tracking-widest text-xs uppercase">Hall of Fame</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Member <span className="text-[#0ea5ff]">Stories</span>
          </h2>

          <div className="flex flex-col items-center gap-4 mt-8">
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-6 h-6 text-[#0ea5ff] fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-400 font-light tracking-wide italic">"Voted #1 Premium Experience by 500+ members"</p>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={1000}
                transitionSpeed={1000}
                scale={1.03}
                gyroscope={true}
                className="h-full"
              >
                <div className="relative h-full p-10 rounded-[2.5rem] bg-[#0d131f] border border-white/5 shadow-2xl transition-all duration-500 hover:border-[#0ea5ff]/30 group flex flex-col">
                  {/* Quote Icon */}
                  <div className="mb-8 text-[#0ea5ff]/20 group-hover:text-[#0ea5ff]/40 transition-colors duration-500">
                    <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed font-light italic mb-10 flex-grow">
                    "{testimonial.review}"
                  </p>

                  <div className="flex items-center gap-5 pt-8 border-t border-white/5">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#0ea5ff]/30 group-hover:border-[#0ea5ff] transition-all duration-500 group-hover:scale-110">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-white tracking-tight">{testimonial.name}</h4>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-widest">{testimonial.role}</p>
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