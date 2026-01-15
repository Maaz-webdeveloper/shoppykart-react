
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="relative py-24 bg-zinc-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-yellow-400 opacity-20 blur-xl group-hover:opacity-30 transition-opacity"></div>
            <div className="relative aspect-square md:aspect-video lg:aspect-square overflow-hidden rounded-sm border-2 border-yellow-400/20">
              <img 
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1200" 
                alt="Garage workshop" 
                className="w-full h-full object-cover grayscale brightness-75 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              
              {/* Floating Stat */}
              <div className="absolute bottom-8 left-8 bg-black/90 border-l-4 border-yellow-400 p-6 backdrop-blur-sm">
                <span className="block text-4xl font-black text-white italic">15+</span>
                <span className="text-[10px] text-yellow-400 uppercase tracking-widest font-bold">Years of Excellence</span>
              </div>
            </div>
          </div>

          {/* Text Side - Content is on the side, and text is centered as requested */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center text-center space-y-8">
            <div className="space-y-4">
              <span className="text-yellow-400 font-bold uppercase tracking-[0.4em] text-xs">Unmatched Quality</span>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none">
                ABOUT <span className="text-yellow-400">HR AUTO</span> GARAGE
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto"></div>
            </div>

            <div className="max-w-xl">
              <p className="text-zinc-400 text-lg md:text-xl leading-relaxed font-light mb-8 italic">
                "HR Auto Garage is a premier automotive destination dedicated to the art of luxury car care and elite vehicle sourcing. Founded on the principles of integrity, precision, and VIP service, we treat every vehicle as a masterpiece. Whether you're seeking a brand new supercar or a meticulously vetted pre-owned gem, our dealership offers unmatched quality. Our state-of-the-art service center is staffed by master technicians specializing in performance maintenance, ensuring that your driving experience remains as smooth as the day you first turned the key."
              </p>
              
              <div className="grid grid-cols-2 gap-8 text-center">
                <div>
                  <h4 className="text-white font-bold uppercase tracking-tighter italic text-2xl">Certified</h4>
                  <p className="text-yellow-400 text-xs uppercase font-bold tracking-widest mt-1">Mechanics</p>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-tighter italic text-2xl">Premium</h4>
                  <p className="text-yellow-400 text-xs uppercase font-bold tracking-widest mt-1">Car Parts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Graphic */}
      <div className="absolute -top-24 -right-24 w-96 h-96 border border-yellow-400/5 rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 border border-yellow-400/5 rounded-full pointer-events-none"></div>
    </section>
  );
};

export default AboutUs;
