import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Mail, Lock, User, UserPlus, Loader2, Film } from 'lucide-react';

const Register = () => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:5053/api/account/register', { displayName, email, password });
      localStorage.setItem('user', JSON.stringify(res.data));
      window.location.href = '/'; 
    } catch (err) {
      if (Array.isArray(err.response?.data)) {
        setError(err.response.data[0].description);
      } else {
        setError(err.response?.data || 'Възникна грешка при регистрацията.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6 relative overflow-hidden py-24">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-red-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="bg-red-600 text-white p-2 rounded-xl group-hover:scale-110 transition-transform">
              <Film size={24} />
            </div>
            <span className="text-2xl font-black italic tracking-tighter text-white uppercase">
              Cinema<span className="text-red-600">Pro</span>
            </span>
          </Link>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-2">Създай профил</h1>
          <p className="text-gray-400 text-sm font-bold tracking-widest uppercase">Стани част от клуба</p>
        </div>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl text-sm font-bold mb-6 text-center">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 pl-4">Име и Фамилия</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" required value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 outline-none py-4 pl-12 pr-4 rounded-2xl text-white font-bold focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all placeholder:text-gray-600"
                  placeholder="Иван Иванов"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 pl-4">Имейл Адрес</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 outline-none py-4 pl-12 pr-4 rounded-2xl text-white font-bold focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all placeholder:text-gray-600"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 pl-4">Парола</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 outline-none py-4 pl-12 pr-4 rounded-2xl text-white font-bold focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all placeholder:text-gray-600"
                  placeholder="Минимум 6 символа"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-red-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-red-700 transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.4)] flex items-center justify-center gap-3 disabled:opacity-50 mt-4">
              {loading ? <Loader2 className="animate-spin" /> : <><UserPlus size={18} /> Регистрирай се</>}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm font-bold mt-8">
            Вече имате профил? <Link to="/login" className="text-white hover:text-red-500 transition-colors uppercase tracking-widest text-[10px] ml-1">Вход</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;