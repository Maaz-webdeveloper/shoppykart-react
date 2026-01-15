
import React from 'react';

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Garage" 
          className="w-full h-full object-cover grayscale brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-grid-white opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block px-4 py-1 border border-yellow-400/50 bg-black/50 backdrop-blur-md rounded-full mb-6 animate-bounce">
          <span className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em]">
            Elite Performance & Style
          </span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter mb-4 leading-none">
          VIP AUTO <span className="text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]">SERVICE</span>
        </h1>
        
        <p className="text-lg md:text-2xl font-light text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed uppercase tracking-widest">
          Luxury Auto Care & Car Dealership <br />
          <span className="text-white font-bold italic">Used and Brand New Cars Available</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onBookClick}
            className="group relative w-full sm:w-auto overflow-hidden bg-yellow-400 text-black px-10 py-5 rounded-sm font-black uppercase tracking-[0.2em] transition-all hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Book Appointment</span>
            <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 opacity-20"></div>
          </button>
          
          <a
            href="tel:+1234567890"
            className="w-full sm:w-auto border-2 border-white hover:border-yellow-400 hover:text-yellow-400 text-white px-10 py-5 rounded-sm font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            Call Now
          </a>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-yellow-400"></div>
          <span className="rotate-90 text-[10px] font-bold uppercase tracking-[0.5em] text-yellow-400">EST 2024</span>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
