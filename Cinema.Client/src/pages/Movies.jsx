import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Film, ArrowUpRight, Search, Filter, X } from 'lucide-react';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Всички');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5053/api/movies')
      .then(res => {
        setMovies(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Грешка при зареждане на филмите:", err);
        setLoading(false);
      });
  }, []);

  const genres = ['Всички', ...new Set(movies.map(m => m.genre.split(',')[0].trim()))];

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'Всички' || movie.genre.includes(selectedGenre);
    return matchesSearch && matchesGenre;
  });

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА КАТАЛОГА...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/5 pb-8">
          <div className="flex items-center gap-3">
            <div className="w-2 h-10 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]"></div>
            <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
              Актуални <span className="text-red-600">Прожекции</span>
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative group min-w-70">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-red-500 transition-colors" size={18} />
              <input 
                type="text"
                placeholder="Търси филм по заглавие..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-3 pl-12 pr-4 rounded-xl text-xs font-bold outline-none focus:border-red-600/50 focus:bg-white/10 transition-all placeholder:text-gray-600"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="relative min-w-45">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <select 
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-3 pl-11 pr-4 rounded-xl text-xs font-bold outline-none cursor-pointer focus:border-red-600/50 appearance-none transition-all"
              >
                {genres.map(g => <option key={g} value={g} className="bg-[#111]">{g}</option>)}
              </select>
            </div>
          </div>
        </div>

        {filteredMovies.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {filteredMovies.map(movie => (
              <div 
                key={movie.id} 
                className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col group hover:border-red-600/30 transition-all duration-300 relative"
              >
                <div className="aspect-2/3 w-full bg-black/50 relative overflow-hidden">
                  <img 
                    src={`http://localhost:5053${movie.imageUrl}`} 
                    alt={movie.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 backdrop-blur-xs">
                    <button 
                      onClick={() => navigate(`/movie/${movie.id}`)}
                      className="bg-red-600 text-white font-black uppercase tracking-widest text-[11px] px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:bg-red-700 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      Виж детайли <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between grow border-t border-white/5">
                  <div>
                    <h3 className="font-black text-base uppercase tracking-tight text-white mb-1.5 group-hover:text-red-500 transition-colors line-clamp-1">
                      {movie.title}
                    </h3>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                      {movie.genre}
                    </p>
                  </div>
                  {}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5 text-[11px] text-gray-400 font-bold">
                    <span className="flex items-center gap-1 text-red-500">
                      <Film size={12} fill="currentColor" /> 
                      <span className="text-gray-400">{movie.durationMinutes || movie.duration || 120} мин</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center border-2 border-dashed border-white/5 rounded-3xl">
            <Search className="mx-auto text-gray-700 mb-4" size={48} />
            <h3 className="text-xl font-black uppercase italic text-gray-500 mb-2">Няма открити филми</h3>
            <p className="text-sm text-gray-600 font-bold">Опитайте с друго заглавие или променете жанра.</p>
            <button 
              onClick={() => {setSearchTerm(''); setSelectedGenre('Всички');}}
              className="mt-6 text-red-500 text-xs font-black uppercase tracking-widest hover:text-white transition-colors"
            >
              Изчисти филтрите
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Movies;