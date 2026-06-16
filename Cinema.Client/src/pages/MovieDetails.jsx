import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ChevronLeft, Calendar, Clock, Star, ThumbsUp, MessageSquare, Send, Loader2, MapPin, Armchair, Building } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [movie, setMovie] = useState(null);
  const [cinemas, setCinemas] = useState([]);
  const [allShowtimes, setAllShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const [selectedCity, setSelectedCity] = useState('София');
  const [selectedCinemaId, setSelectedCinemaId] = useState(null);
  const [selectedDateStr, setSelectedDateStr] = useState(''); 

  
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  
  const getCityForCinema = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('sofia') || lowerName.includes('paradise')) return 'София';
    if (lowerName.includes('plovdiv')) return 'Пловдив';
    if (lowerName.includes('плевен') || lowerName.includes('panorama')) return 'Плевен';
    return 'Варна';
  };

  
  const getNext7Days = () => {
    const days = [];
    const options = { weekday: 'short', day: 'numeric', month: 'short' };
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;

      let label = d.toLocaleDateString('bg-BG', options);
      if (i === 0) label = "Днес";
      if (i === 1) label = "Утре";

      days.push({ dateStr, label });
    }
    return days;
  };

  const daysArray = getNext7Days();

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const movieRes = await axios.get(`http://localhost:5053/api/movies/${id}`);
        setMovie(movieRes.data);

        const cinemasRes = await axios.get(`http://localhost:5053/api/cinemas`);
        setCinemas(cinemasRes.data);

        const sofiaCinemas = cinemasRes.data.filter(c => getCityForCinema(c.name) === 'София');
        if (sofiaCinemas.length > 0) {
          setSelectedCinemaId(sofiaCinemas[0].id);
        }

        const showtimesRes = await axios.get(`http://localhost:5053/api/showtimes`);
        setAllShowtimes(showtimesRes.data);

        setSelectedDateStr(daysArray[0].dateStr);

        const reviewsRes = await axios.get(`http://localhost:5053/api/reviews/movie/${id}`);
        setReviews(reviewsRes.data);
      } catch (err) {
        console.error("Грешка при зареждане на данните:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleCityChange = (city) => {
    setSelectedCity(city);
    const filtered = cinemas.filter(c => getCityForCinema(c.name) === city);
    if (filtered.length > 0) {
      setSelectedCinemaId(filtered[0].id);
    } else {
      setSelectedCinemaId(null);
    }
  };

  
  const filteredShowtimes = allShowtimes.filter(s => {
    if (!s.startTime) return false;
    const sDateStr = s.startTime.split('T')[0];
    return s.movieId === parseInt(id) && 
           s.cinemaId === selectedCinemaId && 
           sDateStr === selectedDateStr;
  });

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await axios.post('http://localhost:5053/api/reviews', {
        movieId: parseInt(id),
        rating,
        comment
      }, { headers: { Authorization: `Bearer ${user.token}` } });
      setReviews([res.data, ...reviews]);
      setComment('');
      setRating(5);
    } catch (err) {
      console.error(err);
    } finally {
      
      setIsSubmitting(false);
    }
  };

  const handleLike = async (reviewId) => {
    if (!user || !user.token) return;
    try {
      await axios.post(`http://localhost:5053/api/reviews/${reviewId}/like`, {}, { headers: { Authorization: `Bearer ${user.token}` } });
      setReviews(reviews.map(r => r.id === reviewId ? { ...r, likes: r.likes + 1 } : r));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА ПРОГРАМАТА...</div>;
  if (!movie) return <div className="h-screen bg-black text-white p-20">Филмът не е намерен.</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-150 opacity-10 blur-[100px] pointer-events-none select-none">
        <img src={`http://localhost:5053${movie.imageUrl}`} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-white mb-8 uppercase text-[10px] font-black tracking-widest transition-colors group">
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Назад към филмите
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="aspect-2/3 w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group">
            <img src={`http://localhost:5053${movie.imageUrl}`} alt={movie.title} className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1.5 rounded-md uppercase tracking-wider">
              {movie.genre}
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col justify-center">
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-4">{movie.title}</h1>
            <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mb-6 uppercase tracking-widest">
              <span>{movie.durationMinutes} мин</span>
              <span>•</span>
              <span className="text-red-500">{movie.genre}</span>
              <span>•</span>
              <div className="flex items-center gap-1 text-amber-400 font-black">
                <Star size={14} fill="currentColor" /> 
                {reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "Няма оценки"}
              </div>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-2xl">{movie.description}</p>
          </div>
        </div>

        {}
        <div className="mb-24 bg-white/5 border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl backdrop-blur-md">
          {}
          <h2 className="text-2xl font-black italic uppercase tracking-tight mb-8 text-center md:text-left text-transparent bg-clip-text bg-linear-to-r from-white to-gray-500">Купи Билет Онлайн</h2>
          
          {}
          <div className="mb-6">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-1"><Building size={12}/> Етап 1: Изберете град</p>
            <div className="flex flex-wrap gap-2.5">
              {['София', 'Пловдив', 'Плевен', 'Варна'].map(city => (
                <button
                  key={city}
                  onClick={() => handleCityChange(city)}
                  className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all border ${
                    selectedCity === city 
                      ? 'bg-white border-white text-black font-black shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                      : 'bg-black/40 border-white/5 text-gray-500 hover:text-white hover:border-white/20'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="mb-6 border-t border-white/5 pt-5">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-1"><MapPin size={12}/> Етап 2: Изберете киносалон</p>
            <div className="flex flex-wrap gap-2.5">
              {cinemas.filter(c => getCityForCinema(c.name) === selectedCity).map(c => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCinemaId(c.id)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all border ${
                    selectedCinemaId === c.id 
                      ? 'bg-red-600 border-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.4)]' 
                      : 'bg-black/30 border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="mb-8 border-t border-white/5 pt-5">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-1"><Calendar size={12}/> Етап 3: Изберете ден от 7-дневната програма</p>
            <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
              {daysArray.map(d => (
                <button
                  key={d.dateStr}
                  onClick={() => setSelectedDateStr(d.dateStr)}
                  className={`px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider shrink-0 transition-all border ${
                    selectedDateStr === d.dateStr
                      ? 'bg-red-600 border-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.3)] font-black'
                      : 'bg-black/40 border-white/5 text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {}
          <div className="border-t border-white/5 pt-5">
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4 flex items-center gap-1"><Clock size={12}/> Етап 4: Налични прожекции</p>
            
            {filteredShowtimes.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredShowtimes.map(s => {
                  const rawTime = s.startTime.split('T')[1];
                  const timeStr = rawTime ? rawTime.substring(0, 5) : "19:15";

                  return (
                    <Link
                      key={s.id}
                      to={`/booking/${s.id}`}
                      className="bg-black/40 border border-white/5 p-5 rounded-2xl flex flex-col justify-between hover:border-red-600 hover:bg-red-600/5 transition-all group hover:scale-102 duration-200"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="bg-white/5 border border-white/10 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">
                          {s.hallNumber}
                        </div>
                        <div className="text-xl font-black italic text-red-500 group-hover:text-white transition-colors">
                          {timeStr} ч.
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
                        <span className="text-[10px] font-black uppercase text-gray-600 tracking-widest flex items-center gap-1"><Armchair size={10}/> Схема</span>
                        <span className="text-base font-black text-white">{s.price.toFixed(2)} €</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="bg-black/20 border border-white/5 border-dashed rounded-2xl p-8 text-center text-sm font-bold italic text-gray-600">
                Няма налични прожекции за избраната комбинация.
              </div>
            )}
          </div>

        </div>

        {}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <h2 className="text-xl font-black italic uppercase tracking-tight mb-6">Вашата оценка</h2>
            {user ? (
              <form onSubmit={handleReviewSubmit} className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-6 shadow-xl">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 pl-2">Изберете рейтинг</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button" key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-gray-600 hover:scale-120 transition-transform duration-150"
                      >
                        <Star 
                          size={28} 
                          fill={(hoverRating || rating) >= star ? "#fbbf24" : "none"} 
                          className={(hoverRating || rating) >= star ? "text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]" : "text-gray-600"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2 pl-2">Вашето мнение</label>
                  <textarea 
                    rows="4" required
                    placeholder="Споделете какво мислите за филма..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 outline-none p-4 rounded-xl text-sm font-bold focus:border-red-600 transition-all text-white placeholder:text-gray-600 resize-none"
                  />
                </div>
                <button 
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-red-600 text-white py-4 rounded-xl font-black uppercase tracking-wider text-xs hover:bg-red-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={16} /> : <><Send size={14} /> Изпрати отзив</>}
                </button>
              </form>
            ) : (
              <div className="bg-white/5 border border-white/5 backdrop-blur-md p-6 rounded-3xl text-center border-dashed">
                <MessageSquare className="mx-auto text-gray-600 mb-3" size={32} />
                <p className="text-sm font-bold text-gray-400 mb-4">Само членове на клуба могат да оставят ревюта и оценки.</p>
                <Link to="/login" className="inline-block bg-white text-black px-6 py-2.5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 hover:text-white transition-colors">
                  Вход в профила
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xl font-black italic uppercase tracking-tight mb-6 flex items-center gap-2">
              Отзиви от зрители <span className="bg-white/10 px-2.5 py-0.5 rounded-full text-xs font-black font-sans text-gray-400">{reviews.length}</span>
            </h2>
            {reviews.length === 0 ? (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center italic text-gray-500 font-medium">
                Все още няма коментари за този филм. Бъдете първият, който ще сподели мнение!
              </div>
            ) : (
              <div className="space-y-4 max-h-125 overflow-y-auto pr-2 custom-scrollbar">
                {reviews.map((rev) => (
                  <div key={rev.id} className="bg-[#111] border border-white/5 p-6 rounded-2xl flex flex-col justify-between gap-4 group hover:border-white/10 transition-colors">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-black text-sm uppercase tracking-wider text-white">{rev.customerName}</h4>
                          <p className="text-[10px] text-gray-600 font-bold">{new Date(rev.createdAt).toLocaleDateString('bg-BG')}</p>
                        </div>
                        <div className="flex gap-0.5 text-amber-400">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={14} fill={i < rev.rating ? "currentColor" : "none"} className={i < rev.rating ? "text-amber-400" : "text-gray-800"}/>
                          ))}
                        </div>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed">{rev.comment}</p>
                    </div>
                    <div className="flex justify-end border-t border-white/5 pt-3">
                      <button onClick={() => handleLike(rev.id)} className="flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-red-500 transition-colors group/like">
                        <ThumbsUp size={14} className="group-hover/like:scale-120 transition-transform" /> 
                        <span>{rev.likes} Харесвания</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MovieDetails;