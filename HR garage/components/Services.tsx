
import React from 'react';
import { SERVICES } from '../constants';

interface ServicesProps {
  onBookClick: () => void;
}

const Services: React.FC<ServicesProps> = ({ onBookClick }) => {
  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white mb-4">
              OUR <span className="text-yellow-400">PREMIUM</span> SERVICES
            </h2>
            <div className="h-2 w-32 bg-yellow-400 mb-6"></div>
            <p className="text-gray-400 text-lg uppercase tracking-wide">
              We provide world-class automotive solutions for luxury vehicles and performance cars.
            </p>
          </div>
          <div className="text-right">
            <span className="text-8xl font-black text-white/5 absolute -top-10 right-0 select-none">EXPERTISE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group bg-zinc-900/50 border border-zinc-800 p-4 hover:border-yellow-400 transition-all duration-300 flex flex-col h-full relative overflow-hidden"
            >
              {/* Card Image */}
              <div className="relative h-56 w-full mb-6 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-2xl font-bold uppercase italic tracking-tighter text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {service.name}
                </h3>
                <p className="text-zinc-500 text-sm mb-6 flex-grow leading-relaxed">
                  {service.description}
                </p>
                <button
                  onClick={onBookClick}
                  className="w-full bg-transparent border border-white text-white group-hover:bg-yellow-400 group-hover:border-yellow-400 group-hover:text-black py-3 font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2"
                >
                  Book Now
                  <svg className="w-4 h-4 transform transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>

              {/* Background Accent */}
              <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-yellow-400 rotate-45 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
