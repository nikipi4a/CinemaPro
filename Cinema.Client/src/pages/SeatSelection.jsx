import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion'; // eslint-disable-line
import { ChevronLeft, Armchair, Ticket, CheckCircle2, Loader2, User } from 'lucide-react';
import PaymentModal from '../components/PaymentModal'; 

const SeatSelection = () => {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const [showtime, setShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const [bookedSeats, setBookedSeats] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false); 
  const [bookingSuccess, setBookingSuccess] = useState(false); 

  
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchShowtimeDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5053/api/showtimes/${showtimeId}`);
        setShowtime(res.data);

        const bookedRes = await axios.get(`http://localhost:5053/api/bookings/${showtimeId}`);
        setBookedSeats(bookedRes.data);
      } catch (err) {
        console.error("Грешка при зареждане:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchShowtimeDetails();
  }, [showtimeId]);

  const toggleSeat = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handlePaymentSuccess = async () => {
    setIsPaymentOpen(false); 
    setIsSubmitting(true);
    
    try {
      await axios.post('http://localhost:5053/api/bookings', {
        showtimeId: parseInt(showtimeId),
        seats: selectedSeats
      }, {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });
      
      setBookingSuccess(true);
    } catch (error) {
      console.error("Грешка при резервация", error);
      alert(error.response?.data || "Възникна грешка при обработката.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenPayment = () => {
    if (!user || !user.token) {
      alert("Моля, влезте в профила си, за да резервирате билети.");
      navigate('/login');
      return;
    }
    setIsPaymentOpen(true); 
  };

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА ЗАЛАТА...</div>;
  if (!showtime) return <div className="h-screen bg-black text-white p-20">Прожекцията не е намерена.</div>;

  if (bookingSuccess) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-white px-6">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="bg-green-500 text-white p-6 rounded-full mb-8 shadow-[0_0_50px_rgba(34,197,94,0.4)]">
          <CheckCircle2 size={80} />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter mb-4 text-center">
          Успешна резервация, {user?.displayName}!
        </h1>
        <p className="text-gray-400 text-xl mb-12 text-center max-w-lg">
          Вашите места <span className="text-white font-bold">{selectedSeats.join(', ')}</span> за <span className="text-red-500 font-bold">{showtime.movie?.title}</span> са платени и запазени.
        </p>
        <button onClick={() => navigate('/tickets')} className="bg-white text-black px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors">
          Към Моите Билети
        </button>
      </div>
    );
  }

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-48 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-white mb-6 uppercase text-[10px] font-black tracking-widest transition-colors group">
              <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Назад
            </button>
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-2">
              {showtime.movie?.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-500 font-bold uppercase text-xs tracking-widest">
              <span className="text-red-600">{showtime.cinema?.name}</span>
              <span>•</span>
              <span>{showtime.hallNumber}</span>
              <span>•</span>
              <span>{new Date(showtime.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ч.</span>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl hidden md:block">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Единична цена</p>
            <p className="text-2xl font-black italic">{showtime.price.toFixed(2)} €</p>
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="w-full max-w-3xl mb-24 relative">
            <div className="h-2 w-full bg-linear-to-b from-red-600 to-transparent rounded-full shadow-[0_20px_50px_rgba(220,38,38,0.3)]"></div>
            <p className="text-center text-[10px] uppercase tracking-[1.5em] text-gray-700 mt-6 font-black">ЕКРАН</p>
          </div>

          <div className="grid gap-4 mb-16 select-none">
            {rows.map(row => (
              <div key={row} className="flex gap-3 items-center">
                <span className="w-6 text-gray-800 font-black text-[10px]">{row}</span>
                <div className="flex gap-2 sm:gap-3">
                  {Array.from({ length: seatsPerRow }).map((_, i) => {
                    const seatId = `${row}${i + 1}`;
                    const isSelected = selectedSeats.includes(seatId);
                    const isBooked = bookedSeats.includes(seatId);

                    return (
                      <motion.button
                        key={seatId}
                        whileHover={!isBooked ? { scale: 1.2, y: -2 } : {}}
                        whileTap={!isBooked ? { scale: 0.9 } : {}}
                        onClick={() => !isBooked && toggleSeat(seatId)}
                        disabled={isBooked}
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-t-xl flex items-center justify-center transition-all duration-300 border ${
                          isBooked 
                            ? 'bg-[#111] border-[#222] text-[#333] cursor-not-allowed opacity-50' 
                            : isSelected 
                              ? 'bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]' 
                              : 'bg-white/5 border-white/5 text-gray-700 hover:text-white hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        <Armchair size={14} className={isSelected ? 'animate-pulse' : ''} />
                      </motion.button>
                    );
                  })}
                </div>
                <span className="w-6 text-gray-800 font-black text-[10px] text-right">{row}</span>
              </div>
            ))}
          </div>

          {}
          <div className="flex flex-wrap justify-center gap-8 border-t border-white/5 pt-10 pb-10 w-full max-w-2xl">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-500">
              <div className="w-4 h-4 bg-white/5 border border-white/5 rounded-sm"></div> Свободно
            </div>
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-500">
              <div className="w-4 h-4 bg-red-600 border border-red-500 rounded-sm shadow-[0_0_10px_rgba(220,38,38,0.5)]"></div> Избрано
            </div>
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-500">
              <div className="w-4 h-4 bg-[#111] border border-[#222] rounded-sm"></div> Заето
            </div>
          </div>
        </div>
      </div>

      {}
      <AnimatePresence>
        {selectedSeats.length > 0 && (
          <motion.div 
            initial={{ y: 200, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            exit={{ y: 200, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 bg-white text-black p-4 md:p-6 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] z-40 border-t-4 border-red-600 flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {user ? (
              <>
                <div className="flex items-center gap-6 w-full md:w-auto">
                   <div className="bg-red-600 text-white p-4 rounded-2xl hidden lg:block">
                      <Ticket size={32} />
                   </div>
                   <div className="flex-1">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Здравей, {user.displayName}</p>
                      <h3 className="text-xl font-black italic uppercase leading-none">{selectedSeats.join(', ')}</h3>
                      <p className="text-xs text-gray-500 font-bold mt-1 uppercase">{selectedSeats.length} x {showtime.price.toFixed(2)} €</p>
                   </div>
                </div>

                <div className="flex items-center gap-6 w-full md:w-auto justify-between">
                   <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Общо</p>
                      <h3 className="text-3xl font-black italic uppercase tracking-tighter">{(selectedSeats.length * showtime.price).toFixed(2)} €</h3>
                   </div>
                   
                   <button 
                      onClick={handleOpenPayment} 
                      disabled={isSubmitting}
                      className="bg-black text-white px-8 py-4 rounded-2xl font-black uppercase tracking-tighter italic text-lg hover:bg-red-600 transition-all flex items-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center"
                   >
                     Купи онлайн
                   </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
                 <div className="flex items-center gap-4">
                    <div className="bg-gray-100 p-4 rounded-2xl text-gray-400 hidden sm:block">
                       <User size={32} />
                    </div>
                    <div>
                       <h3 className="text-xl font-black italic uppercase leading-none mb-1">Влезте в профила си</h3>
                       <p className="text-xs font-bold text-gray-500 max-w-sm">
                          За да запазите избраните {selectedSeats.length} места, моля влезте или се регистрирайте безплатно.
                       </p>
                    </div>
                 </div>
                 <button onClick={() => navigate('/login')} className="bg-red-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-black transition-all shadow-[0_10px_20px_rgba(220,38,38,0.3)] w-full md:w-auto">
                    Вход / Регистрация
                 </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {}
      <PaymentModal 
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
        totalPrice={selectedSeats.length * (showtime?.price || 0)}
        movieTitle={showtime?.movie?.title}
        seats={selectedSeats}
      />
    </div>
  );
};

export default SeatSelection;