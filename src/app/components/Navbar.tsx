import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'bg-gradient-to-r from-[#05070d]/90 via-[#080c16]/90 to-[#05070d]/90 backdrop-blur-2xl border-b border-white/5 shadow-2xl'
          : 'bg-gradient-to-r from-[#05070d]/95 via-[#080c16]/95 to-[#05070d]/95 border-b border-white/5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="w-11 h-11 bg-white/5 rounded-2xl flex items-center justify-center overflow-hidden border border-white/10 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <img src="/assets/logo.png" alt="EliteFitness Logo" className="w-full h-full object-cover" />
            </div>
            <span className="text-[2rem] font-black text-white tracking-[-0.04em] leading-none">
              Elite<span className="text-[#0ea5ff]">Fitness</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-12">
            {['home', 'services', 'plans', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-[#9aa6bf] hover:text-white transition-all duration-300 capitalize font-semibold text-sm tracking-[0.18em] relative group px-1"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0ea5ff] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="px-9 py-3 bg-[#0ea5ff] text-white rounded-full font-black text-sm tracking-[0.08em] uppercase hover:shadow-xl hover:shadow-[#0ea5ff]/30 transition-all duration-300 hover:scale-105"
            >
              GET STARTED
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300 border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0B0E14] backdrop-blur-3xl border-b border-white/5 shadow-2xl">
            <div className="flex flex-col p-8 gap-6">
              {['home', 'services', 'plans', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-[#9aa6bf] hover:text-[#0ea5ff] transition-colors duration-300 capitalize font-bold text-sm tracking-widest text-left"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full py-4 bg-[#0ea5ff] text-white rounded-2xl font-bold text-xs tracking-widest uppercase hover:shadow-xl hover:shadow-[#0ea5ff]/30 transition-all duration-300"
              >
                GET STARTED
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}