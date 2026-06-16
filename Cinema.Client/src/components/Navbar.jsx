import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Film, LogIn, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-red-600 text-white p-2.5 rounded-2xl group-hover:scale-105 group-hover:rotate-3 transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.3)] group-hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]">
            <Film size={26} strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-black italic tracking-tighter text-white uppercase drop-shadow-md">
            Cinema<span className="text-red-600">Pro</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link to="/movies" className={`text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 ${location.pathname === '/movies' ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-gray-400 hover:text-white'}`}>Филми</Link>
          <Link to="/cinemas" className={`text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 ${location.pathname === '/cinemas' ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-gray-400 hover:text-white'}`}>Кина</Link>
          {user && (
             <Link to="/tickets" className={`text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 ${location.pathname === '/tickets' ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-gray-400 hover:text-white'}`}>Билети</Link>
          )}
        </div>

        <div className="flex items-center gap-6">
          {user ? (
            <>
              <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-gray-300">
                <User size={14} className="text-red-500" />
                Здравей, <span className="text-white uppercase tracking-widest">{user.displayName}</span>
              </div>
              <button onClick={handleLogout} className="group relative flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 hover:bg-red-600 hover:text-white border border-white/5">
                Изход <LogOut size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </>
          ) : (
            <Link to="/login" className="group relative flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 hover:bg-red-600 hover:text-white shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_10px_25px_rgba(220,38,38,0.4)] hover:-translate-y-1">
              <LogIn size={16} className="group-hover:-translate-x-1 transition-transform" /> Вход
            </Link>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;