
import React from 'react';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black border-t border-zinc-800 pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-yellow-400 flex items-center justify-center rounded-sm">
                <span className="text-black font-black text-xl italic">HR</span>
              </div>
              <span className="font-oswald text-2xl font-bold tracking-tighter text-white">
                AUTO GARAGE
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed uppercase tracking-wide">
              Your trusted partner for luxury automotive sales and elite repair services. Experience the VIP difference.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-blue-800 hover:text-black hover:border-yellow-400 transition-all">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33a5.93,5.93,0,0,0-6.27,6.33V7.46H5V12h2.9v11.5h5.5V12h3.94Z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all">
                <span className="sr-only">Instagram</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2.16c3.2,0,3.58.01,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s-.01,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38,3.85,3.93,2.31,7.15,2.16c1.27-.06,1.65-.07,4.85-.07m0-2C8.74,0,8.33.02,7.05.08,2.71.28.28,2.71.08,7.05.02,8.33,0,8.74,0,12s.02,3.67.08,4.95c.2,4.34,2.63,6.77,6.97,6.97,1.28.06,1.69.08,4.95.08s3.67-.02,4.95-.08c4.34-.2,6.77-2.63,6.97-6.97.06-1.28.08-1.69.08-4.95s-.02-3.67-.08-4.95c-.2-4.34-2.63-6.77-6.97-6.97C15.67.02,15.26,0,12,0Z"/><path d="M12,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84Zm0,10.16A4,4,0,1,1,16,12,4,4,0,0,1,12,16Z"/><circle cx="18.41" cy="5.59" r="1.44"/></svg>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6 border-l-2 border-yellow-400 pl-4">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-zinc-500 hover:text-yellow-400 text-sm uppercase font-semibold transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6 border-l-2 border-yellow-400 pl-4">Contact Info</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-semibold uppercase tracking-wide">
              <li className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-yellow-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>123 Performance Way,<br />Automotive District, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6 border-l-2 border-yellow-400 pl-4">Our Newsletter</h4>
            <p className="text-zinc-500 text-xs mb-4 uppercase tracking-wider">Subscribe for service deals & car alerts.</p>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="w-full bg-zinc-900 border border-zinc-700 text-white px-4 py-3 text-xs uppercase font-bold focus:outline-none focus:border-yellow-400 transition-colors"
              />
              <button className="w-full bg-yellow-400 text-black py-3 text-xs font-black uppercase tracking-widest hover:bg-yellow-500 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-[0.2em]">
            © 2024 HR AUTO GARAGE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-zinc-600 text-[10px] uppercase font-bold tracking-[0.2em]">
            <a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Background Silhouettes */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 select-none pointer-events-none transform translate-x-10">
        <svg viewBox="0 0 100 50" className="w-full h-full fill-white">
          <path d="M10,40 Q15,40 20,35 T30,30 T50,32 T70,30 T85,35 T90,40" />
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
