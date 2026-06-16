import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Ticket, MapPin, Calendar, Armchair, CreditCard } from 'lucide-react';

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

 
  const getBestToken = () => {
    const keys = ['token', 'userToken', 'accessToken', 'jwt', 'user_token'];
    for (let key of keys) {
      const val = localStorage.getItem(key);
      if (val) return val;
    }
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const parsed = JSON.parse(user);
        if (parsed?.token) return parsed.token;
        if (parsed?.userToken) return parsed.userToken;
      } catch (error) {
  console.log("Няма валиден потребителски обект в кеша.", error);
}
    }
    return null;
  };

  useEffect(() => {
    const token = getBestToken();
    
    if (!token) {
      navigate('/login');
      return;
    }

    axios.get('http://localhost:5053/api/bookings', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setTickets(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Грешка при зареждане на билетите:", err);
        setLoading(false);
      });
  }, [navigate]);

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА БИЛЕТИТЕ...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        <div className="flex items-center gap-3 mb-12 border-b border-white/5 pb-6">
          <div className="w-2 h-8 bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]"></div>
          <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
            Моите <span className="text-red-600">Билети</span>
          </h1>
        </div>

        {tickets.length > 0 ? (
          <div className="space-y-6">
            {tickets.map(t => (
              <div key={t.id} className="bg-[#111] border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row items-stretch hover:border-red-600/20 transition-all duration-300">
                
                <div className="w-full md:w-44 bg-black relative shrink-0 aspect-2/3 md:aspect-auto">
                  <img 
                    src={`http://localhost:5053${t.movieImageUrl || '/images/dune.jpg'}`} 
                    alt={t.movieTitle} 
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 md:p-8 flex flex-col justify-between grow space-y-6">
                  <div>
                    <div className="inline-flex items-center gap-1.5 bg-red-600/10 border border-red-600/20 text-red-500 text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md mb-3">
                      <Ticket size={10} /> Електронна касова бележка #{t.id}
                    </div>
                    <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-tight text-white mb-2">
                      {t.movieTitle}
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-white/2 border border-white/5 p-4 rounded-2xl text-xs font-bold text-gray-400">
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-red-500 shrink-0" />
                      <div>
                        <span className="block text-white text-[10px] uppercase tracking-wider font-black">Киносалон</span>
                        <span className="line-clamp-1">{t.cinemaName}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-red-500 shrink-0" />
                      <div>
                        <span className="block text-white text-[10px] uppercase tracking-wider font-black">Дата и час</span>
                        <span>{t.bookingDate} - {t.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Armchair size={14} className="text-red-500 shrink-0" />
                      <div>
                        <span className="block text-white text-[10px] uppercase tracking-wider font-black">Избрани места</span>
                        <span className="text-red-500 font-black uppercase">{t.seats}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <CreditCard size={14} className="text-red-500 shrink-0" />
                      <div>
                        <span className="block text-white text-[10px] uppercase tracking-wider font-black">Платена сума</span>
                        <span className="text-white">{t.totalPrice?.toFixed(2)} €</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-gray-600 font-bold uppercase tracking-wider border-t border-white/5 pt-4 flex justify-between items-center">
                    <span>* Заповядайте 15 минути преди началото</span>
                    <span className="text-green-500 font-black tracking-widest">✔ ПЛАТЕН С КАРТА</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/2 border border-white/5 p-12 rounded-3xl text-center py-20">
            <Ticket className="mx-auto text-gray-700 mb-4" size={48} />
            <h3 className="text-xl font-black uppercase italic text-gray-500 mb-2">Нямате закупени билети</h3>
            <p className="text-sm text-gray-600 font-bold max-w-xs mx-auto">Все още не сте резервирали места за нито един филм.</p>
            <button 
              onClick={() => navigate('/movies')}
              className="mt-6 bg-red-600 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_15px_rgba(220,38,38,0.3)] cursor-pointer"
            >
              Към програмата
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Tickets;