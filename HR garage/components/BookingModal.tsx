
import React, { useState } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'oil-change',
    date: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    // Simulate API call
    setTimeout(() => {
      // In a real app, we'd handle success here
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-xl bg-zinc-950 border border-yellow-400/30 p-8 shadow-[0_0_50px_rgba(250,204,21,0.15)] animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {step === 1 ? (
          <>
            <div className="mb-8">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">
                BOOK YOUR <span className="text-yellow-400">VIP</span> SERVICE
              </h2>
              <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">Complete the form for priority booking</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-[0.2em]">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="ENTER NAME"
                    className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-yellow-400 uppercase font-bold"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-[0.2em]">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="ENTER PHONE"
                    className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-yellow-400 uppercase font-bold"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-[0.2em]">Select Service</label>
                <select 
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-yellow-400 uppercase font-bold appearance-none"
                  value={formData.service}
                  onChange={e => setFormData({...formData, service: e.target.value})}
                >
                  <option value="oil-change">Oil Change</option>
                  <option value="brakes">Brake Service</option>
                  <option value="diagnostics">Engine Diagnostics</option>
                  <option value="transmission">Transmission Service</option>
                  <option value="other">Other Premium Service</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-yellow-400 font-bold uppercase tracking-[0.2em]">Preferred Date</label>
                <input 
                  required
                  type="date" 
                  className="w-full bg-zinc-900 border border-zinc-800 p-4 text-white text-sm focus:outline-none focus:border-yellow-400 uppercase font-bold"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-yellow-400 text-black py-5 font-black uppercase tracking-[0.3em] hover:bg-yellow-500 transition-all shadow-lg shadow-yellow-400/20 active:scale-95"
              >
                Confirm Appointment
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-12 space-y-6 animate-in slide-in-from-bottom-10 duration-500">
            <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">
                BOOKING <span className="text-yellow-400">SUCCESSFUL</span>
              </h2>
              <p className="text-zinc-500 text-sm font-semibold uppercase tracking-widest max-w-sm mx-auto">
                Thank you, {formData.name}. Our concierge will call you shortly to finalize your appointment.
              </p>
            </div>
            <button 
              onClick={onClose}
              className="px-10 py-3 border border-yellow-400 text-yellow-400 font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
