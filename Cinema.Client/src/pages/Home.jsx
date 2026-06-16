import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShieldCheck, CreditCard, Armchair, ArrowRight, Zap, Star } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [topMovies, setTopMovies] = useState([]);

  useEffect(() => {
    
    axios.get('http://localhost:5053/api/movies')
      .then(res => {
        setTopMovies(res.data.slice(0, 3));
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
      
      {}
      <div className="relative h-screen flex items-center justify-center px-6 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 px-4 py-1.5 rounded-full text-red-500 text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(220,38,38,0.1)]">
            <Zap size={10} fill="currentColor"/> Премиум кино изживяване
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter leading-none select-none">
            ИЗЖИВЕЙ <br/>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-red-600 to-amber-500 drop-shadow-[0_0_30px_rgba(220,38,38,0.2)]">ЕМОЦИЯТА</span>
          </h1>
          
          <p className="text-gray-400 font-medium text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Запази своите места за най-горещите премиери. Кристална картина, потапящ Dolby Atmos звук и безкомпромисен комфорт във всяка зала.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button 
              onClick={() => navigate('/movies')}
              className="bg-red-600 text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_25px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2 cursor-pointer group"
            >
              Към програмата <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => navigate('/cinemas')}
              className="bg-white/5 border border-white/10 text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Нашите кина
            </button>
          </div>
        </div>
      </div>

      {}
      <div className="bg-[#0e0e0e] border-b border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-2xl hover:bg-white/2 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-xl flex items-center justify-center text-red-500 shrink-0"><ShieldCheck size={24}/></div>
            <div>
              <h4 className="font-black uppercase text-xs tracking-wider mb-1">100% Защитена покупка</h4>
              <p className="text-xs text-gray-500 font-semibold">Вашите билети се генерират веднага с криптиран SSL код.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-2xl hover:bg-white/2 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-xl flex items-center justify-center text-red-500 shrink-0"><CreditCard size={24}/></div>
            <div>
              <h4 className="font-black uppercase text-xs tracking-wider mb-1">Бързо плащане</h4>
              <p className="text-xs text-gray-500 font-semibold">Поддръжка на всички видове дебитни/кредитни карти.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-2xl hover:bg-white/2 transition-colors">
            <div className="w-12 h-12 bg-red-600/10 rounded-xl flex items-center justify-center text-red-500 shrink-0"><Armchair size={24}/></div>
            <div>
              <h4 className="font-black uppercase text-xs tracking-wider mb-1">Луксозни VIP Салони</h4>
              <p className="text-xs text-gray-500 font-semibold">Ергономични кожени реклайнери и IMAX 4K екрани.</p>
            </div>
          </div>
        </div>
      </div>

      {}
      {topMovies.length > 0 && (
        <div className="py-24 px-6 max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-16 justify-center md:justify-start">
            <div className="w-2 h-8 bg-red-600 rounded-full"></div>
            <h2 className="text-2xl md:text-4xl font-black uppercase italic tracking-tighter">
              Топ 3 <span className="text-red-600">За Седмицата</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {topMovies.map((movie, index) => (
              <div 
                key={movie.id}
                onClick={() => navigate(`/movie/${movie.id}`)}
                className="relative bg-white/2 border border-white/5 rounded-3xl p-6 flex flex-col items-center text-center group hover:border-red-600/30 transition-all duration-300 cursor-pointer pt-12"
              >
                {}
                <div className="absolute top-10 left-6 text-7xl md:text-9xl font-black italic text-white/5 group-hover:text-red-600/10 select-none transition-colors font-sans leading-none z-0">
                  #{index + 1}
                </div>

                {}
                <div className="aspect-2/3 w-48 rounded-2xl overflow-hidden shadow-2xl relative z-10 mb-6 group-hover:scale-102 transition-transform duration-300 border border-white/10">
                  <img src={`http://localhost:5053${movie.imageUrl}`} alt={movie.title} className="w-full h-full object-cover" />
                </div>

                {}
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-center gap-1 text-amber-400 text-[10px] font-black uppercase tracking-wider">
                    <Star size={12} fill="currentColor" /> ХИТ НА МЕСЕЦА
                  </div>
                  <h3 className="font-black uppercase italic text-lg tracking-tight text-white group-hover:text-red-500 transition-colors line-clamp-1 px-4">
                    {movie.title}
                  </h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{movie.genre}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;