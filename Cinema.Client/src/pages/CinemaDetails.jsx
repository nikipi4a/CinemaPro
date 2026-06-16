import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronLeft, Film, MapPin, Phone, Calendar, Shield } from 'lucide-react';

const CinemaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cinema, setCinema] = useState(null);
  const [loading, setLoading] = useState(true);

  
  const getExtendedCinemaData = (name) => {
    const lower = name.toLowerCase();
    
    if (lower.includes('paradise')) {
      return {
        halls: 14, phone: '02 929 2929', opened: '2013 г.',
        bg: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=1600',
        desc: 'Cinema City Paradise е разположено в един от най-големите и модерни търговски центрове в София. Комплексът разполага с 14 съвременно оборудвани зали, готови да задоволят и най-капризния киноман. Тук се намират дигитална IMAX зала с огромен екран и революционната 4DX седалка за пълно потапяне в атмосферата на филма. Открито през 2013 година, киното бързо се утвърди като водеща локация за официални премиери в страната. Посетителите могат да се насладят и на луксозна VIP зона със самостоятелен салон и кетъринг.'
      };
    }
    if (lower.includes('sofia')) {
      return {
        halls: 6, phone: '02 404 7777', opened: '2006 г.',
        bg: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600',
        desc: 'Кино Арена Mall of Sofia е емблематично за столицата място, намиращо се в самото сърце на града. Със своите 6 обширни салона, то предлага перфектна акустика и висок стандарт на дигитална прожекция. Отворено през 2006 година, киното претърпя сериозни технологични реновации с внедряване на лазерна прожекция от ново поколение. Удобната локация предлага бърз достъп и подземен паркинг за всички гости. Мястото е изключително популярно за среднощни маратони и събирания на големи фен фракции.'
      };
    }
    if (lower.includes('plovdiv')) {
      return {
        halls: 11, phone: '032 273 000', opened: '2009 г.',
        bg: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1600',
        desc: 'Cinema City Mall Plovdiv е основният филмов център под тепетата, предлагащ първокласно кино изживяване. Обектът разполага с 11 дигитализирани зали, оборудвани с най-новите 3D Dolby системи за съраунд звук. Създадено през 2009 година, то се превърна в културно средище за Пловдив, домакинствайки редица фестивали. Салоните разполагат с ергономични седалки, разположени амфитеатрално за перфектна видимост от всеки ъгъл. Киното разполага и с богат премиум бар за пуканки, начос и освежаващи напитки.'
      };
    }
    
    return {
      halls: 4, phone: '064 800 200', opened: '2014 г.',
      bg: 'https://images.unsplash.com/photo-1595769816263-9b910be24d5f?q=80&w=1600',
      desc: `${name} предлага изключителен уют и високо качество за жителите и гостите на града. Комплексът разполага с модерно оборудвани зали с кристален дигитален звук и картина. Проектирано с мисъл за максимален комфорт, киното предлага луксозни седалки с допълнително пространство за краката. Отваря врати, за да предложи най-чаканите холивудски и български заглавия веднага. Страхотният персонал и перфектната локация го правят незаменима част от градския развлекателен живот.`
    };
  };

  useEffect(() => {
    
    axios.get('http://localhost:5053/api/cinemas')
      .then(res => {
        const foundCinema = res.data.find(c => c.id === parseInt(id));
        setCinema(foundCinema);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="h-screen bg-black flex items-center justify-center text-red-600 font-black italic animate-pulse">ЗАРЕЖДАНЕ НА ИНФОРМАЦИЯТА...</div>;
  if (!cinema) return <div className="h-screen bg-black text-white p-32 flex items-center justify-center font-bold">Киното не е намерено.</div>;

  const info = getExtendedCinemaData(cinema.name);

  return (
    <div className="min-h-screen bg-[#060606] text-white pt-32 pb-24 px-6 relative overflow-hidden flex flex-col justify-center">
      
      {}
      <div className="absolute inset-0 w-full h-full opacity-15 pointer-events-none select-none">
        <img src={info.bg} alt="" className="w-full h-full object-cover filter blur-xs scale-102" />
        <div className="absolute inset-0 bg-linear-to-t from-[#060606] via-transparent to-[#060606]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 w-full">
        
        <button onClick={() => navigate('/cinemas')} className="flex items-center gap-2 text-gray-500 hover:text-white mb-8 uppercase text-[10px] font-black tracking-widest transition-colors group cursor-pointer">
          <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Обратно към киносалоните
        </button>

        <div className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl backdrop-blur-md">
          <span className="text-red-500 text-[10px] font-black uppercase tracking-widest mb-2 block">Детайли за обекта</span>
          <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-6">{cinema.name}</h1>
          
          {}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 border-y border-white/5 py-4 text-xs font-bold text-gray-400">
            <div className="flex items-center gap-2"><Film size={14} className="text-red-500"/> {info.halls} Зали</div>
            <div className="flex items-center gap-2"><Calendar size={14} className="text-red-500"/> Открито: {info.opened}</div>
            <div className="flex items-center gap-2"><Phone size={14} className="text-red-500"/> {info.phone}</div>
            <div className="flex items-center gap-2"><Shield size={14} className="text-red-500"/> 4K & Dolby Audio</div>
          </div>

          {}
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 font-medium">
            {info.desc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 border-t border-white/5 pt-8">
            <div className="text-xs text-gray-500 space-y-1 grow">
              <span className="block font-black text-white uppercase tracking-wider text-[10px]">Адрес на комплекса:</span>
              <p className="flex items-center gap-1"><MapPin size={12} className="text-red-500"/> {cinema.address}</p>
            </div>

            {}
            <button
              onClick={() => navigate('/')}
              className="bg-red-600 border border-red-500 text-white px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] shrink-0 cursor-pointer"
            >
              Виж програмата
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CinemaDetails;