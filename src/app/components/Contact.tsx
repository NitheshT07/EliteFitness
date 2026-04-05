import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import Tilt from 'react-parallax-tilt';

export default function Contact() {
  const [inView, setInView] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-32 bg-[#0B0E14] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-6 py-2 bg-[#0ea5ff]/10 border border-[#0ea5ff]/20 backdrop-blur-md rounded-full mb-6">
            <span className="text-[#0ea5ff] font-bold tracking-widest text-xs uppercase">Connect</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Start Your <span className="text-[#0ea5ff]">Journey</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            We're ready to help you evolve. Reach out today for a consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Form Container with Tilt */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} perspective={1000} transitionSpeed={600}>
              <div className="p-10 rounded-[2.5rem] bg-[#0d131f] border border-white/5 shadow-2xl h-full flex flex-col">
                <h3 className="text-3xl font-black text-white mb-8 tracking-tight">Send Message</h3>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-20 h-20 bg-[#0ea5ff] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-[#0ea5ff]/30">
                      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-2 tracking-tight">Received!</h4>
                    <p className="text-gray-500 font-light">We will respond within 2 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      {/* Name */}
                      <div className="relative group/input">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-[#0ea5ff] focus:outline-none transition-all duration-300 font-light"
                          placeholder="Your identity"
                        />
                      </div>

                      {/* Email */}
                      <div className="relative group/input">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-[#0ea5ff] focus:outline-none transition-all duration-300 font-light"
                          placeholder="Electronic mail"
                        />
                      </div>

                      {/* Message */}
                      <div className="relative group/input">
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-[#0ea5ff] focus:outline-none transition-all duration-300 resize-none font-light"
                          placeholder="What's your objective?"
                        ></textarea>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-5 bg-[#0ea5ff] text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:shadow-xl hover:shadow-[#0ea5ff]/40 transition-all duration-200 hover:scale-[1.02] flex items-center justify-center gap-3 mt-auto"
                    >
                      Transmit
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </form>
                )}
              </div>
            </Tilt>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-4 flex flex-col h-full"
          >
            {/* Location Card */}
            <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} perspective={1000} transitionSpeed={600} scale={1.02}>
              <div className="group p-3 rounded-2xl bg-gradient-to-br from-[#0ea5ff]/15 to-[#0d131f] border border-[#0ea5ff]/30 hover:border-[#0ea5ff]/60 transition-all duration-300 shadow-lg hover:shadow-[#0ea5ff]/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0ea5ff] to-[#0088ff] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#0ea5ff]/50 transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white leading-tight">Location</h3>
                    <p className="text-[11px] text-gray-300 font-light leading-tight">
                      560056, RR Layout<br />Bengaluru, Karnataka
                    </p>
                  </div>
                </div>
              </div>
            </Tilt>

            {/* Phone Card */}
            <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} perspective={1000} transitionSpeed={600} scale={1.02}>
              <div className="group p-3 rounded-2xl bg-gradient-to-br from-[#0ea5ff]/15 to-[#0d131f] border border-[#0ea5ff]/30 hover:border-[#0ea5ff]/60 transition-all duration-300 shadow-lg hover:shadow-[#0ea5ff]/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0ea5ff] to-[#0088ff] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#0ea5ff]/50 transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white leading-tight">Phone</h3>
                    <a href="tel:+919902372266" className="text-base font-black text-[#0ea5ff] hover:text-[#7dd8ff] transition-colors leading-tight">
                      +91 99023 72266
                    </a>
                  </div>
                </div>
              </div>
            </Tilt>

            {/* Hours Card */}
            <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} perspective={1000} transitionSpeed={600} scale={1.02}>
              <div className="group p-3 rounded-2xl bg-gradient-to-br from-[#0ea5ff]/15 to-[#0d131f] border border-[#0ea5ff]/30 hover:border-[#0ea5ff]/60 transition-all duration-300 shadow-lg hover:shadow-[#0ea5ff]/20 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0ea5ff] to-[#0088ff] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#0ea5ff]/50 transition-transform duration-300 group-hover:scale-110">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-black text-white leading-tight">Hours</h3>
                    <p className="text-[11px] text-gray-300 font-medium leading-tight">Mon - Sun</p>
                    <p className="text-xs font-black text-[#0ea5ff] leading-tight">5:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </Tilt>

            {/* Mini Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-white/5 flex-grow">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.5437825434223!2d77.63041!3d12.97155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae18b17e16caa9%3A0x1cd8c1a0c5e5e5e5!2sRR%20Layout%2C%20Bengaluru%2C%20Karnataka%20560056!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-300"
              ></iframe>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}