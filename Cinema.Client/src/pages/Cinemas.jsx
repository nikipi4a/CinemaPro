import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Phone, Armchair, Info } from 'lucide-react';

const Cinemas = () => {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  
  const getCinemaStats = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('paradise')) {
      return { halls: 14, phone: '02 929 2929', city: 'СОФИЯ' };
    }
    if (lower.includes('sofia')) {
      return { halls: 6, phone: '02 404 7777', city: 'СОФИЯ' };
    }
    if (lower.includes('plovdiv')) {
      return { halls: 11, phone: '032 273 000', city: 'ПЛОВДИВ' };
    }
    if (lower.includes('panorama')) {
      return { halls: 4, phone: '064 800 200', city: 'ПЛЕВЕН' };
    }
    if (lower.includes('плевен')) {
      return { halls: 4, phone: '064 900 300', city: 'ПЛЕВЕН' };
    }
    return { halls: 12, phone: '052 800 400', city: 'ВАРНА' }; 
  };

  useEffect(() => {
    axios.get('http://localhost:5053/api/cinemas')
      .then(res => {
        setCinemas(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА КИНАТА...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-12 text-center md:text-left">
          Нашите <span className="text-red-600">Киносалони</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cinemas.map(c => {
            const stats = getCinemaStats(c.name);
            return (
              <div key={c.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col justify-between hover:border-red-600/40 transition-all duration-300 group relative overflow-hidden">
                
                {}
                <div className="absolute top-4 right-4 bg-black/60 border border-white/10 text-[9px] font-black px-2.5 py-1 rounded-md tracking-widest text-red-500">
                  {stats.city}
                </div>

                <div>
                  <div className="w-12 h-12 bg-red-600/10 border border-red-600/20 rounded-2xl flex items-center justify-center text-red-500 mb-6 group-hover:scale-110 transition-transform">
                    <MapPin size={22} />
                  </div>

                  <h3 className="text-xl font-black uppercase italic tracking-tight mb-4 text-white group-hover:text-red-500 transition-colors">
                    {c.name}
                  </h3>

                  <div className="space-y-3 text-xs text-gray-400 mb-8">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-red-600 shrink-0" />
                      <span>{c.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Armchair size={14} className="text-red-600 shrink-0" />
                      <span className="font-bold text-white">{stats.halls} Зали</span>
                      <span className="text-gray-600 text-[10px]">(вкл. IMAX & 4DX)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-red-600 shrink-0" />
                      <span>{stats.phone}</span>
                    </div>
                  </div>
                </div>

                {}
                <button
                  onClick={() => navigate(`/cinema/${c.id}`)}
                  className="w-full bg-white/5 border border-white/10 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Info size={14} /> Повече за киното
                </button>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Cinemas;