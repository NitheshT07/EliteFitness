import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Tilt from 'react-parallax-tilt';

const plans = [
  {
    name: 'Basic',
    price: '999',
    period: 'month',
    features: [
      'Access to gym equipment',
      'Locker facility',
      '2 group classes per week',
      'Basic nutrition guide',
      'Fitness assessment',
    ],
    popular: false,
  },
  {
    name: 'Standard',
    price: '1999',
    period: 'month',
    features: [
      'Everything in Basic',
      'Personal trainer (4 sessions/month)',
      'Unlimited group classes',
      'Advanced nutrition plan',
      'Body composition analysis',
      'Free gym merchandise',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: '2999',
    period: 'month',
    features: [
      'Everything in Standard',
      'Personal trainer (12 sessions/month)',
      '24/7 gym access',
      'Spa & sauna access',
      'Custom meal plans',
      'Priority equipment access',
      'Guest passes (4 per month)',
    ],
    popular: false,
  },
];

export default function Plans() {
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

    const element = document.getElementById('plans');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section id="plans" className="relative py-32 bg-[#0B0E14] overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-[500px] h-[500px] bg-[#0ea5ff]/10 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-[#0ea5ff]/5 rounded-full blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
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
            <span className="text-[#0ea5ff] font-bold tracking-widest text-xs uppercase">Choose Your Journey</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
            Membership <span className="text-[#0ea5ff]">Plans</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            Flexible options designed for every stage of your fitness evolution.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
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
                scale={1.03}
                gyroscope={true}
                className="h-full"
              >
                <div
                  className={`relative h-full p-10 rounded-[2.5rem] backdrop-blur-xl border transition-all duration-500 flex flex-col ${plan.popular
                      ? 'bg-[#0d131f] border-[#0ea5ff]/50 shadow-[0_0_50px_rgba(0,163,255,0.2)]'
                      : 'bg-[#0d131f] border-white/5 hover:border-[#0ea5ff]/30 shadow-2xl'
                    }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 px-6 py-1.5 bg-[#0ea5ff] text-white rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg shadow-[#0ea5ff]/40">
                      Most Popular
                    </div>
                  )}

                  {/* Content */}
                  <div className="relative z-10 flex-grow">
                    <h3 className="text-3xl font-black text-white mb-6">{plan.name}</h3>

                    {/* Price */}
                    <div className="mb-10">
                      <div className="flex items-baseline gap-1">
                        <span className="text-gray-400 text-xl font-bold">₹</span>
                        <span className="text-6xl font-black text-white">{plan.price}</span>
                        <span className="text-gray-500 text-sm font-light">/{plan.period}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="space-y-4 mb-10">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#0ea5ff]"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2.5}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-400 text-sm leading-relaxed font-light">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full py-5 rounded-2xl font-bold text-sm tracking-widest uppercase transition-all duration-300 ${plan.popular
                        ? 'bg-[#0ea5ff] text-white shadow-xl shadow-[#0ea5ff]/30 hover:shadow-[#0ea5ff]/50 hover:scale-[1.02]'
                        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:scale-[1.02]'
                      }`}
                  >
                    Select Plan
                  </button>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* Support Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm font-light tracking-wide">
            Need a custom quote for corporate or group memberships? <span className="text-[#00A3FF] cursor-pointer hover:underline">Contact Us</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}