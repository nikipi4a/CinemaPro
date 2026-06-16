import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Mail, Phone, MapPin, ShieldCheck, CreditCard } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0b0b] border-t border-white/5 text-gray-400 pt-16 pb-8 px-6 mt-auto relative z-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 p-2 rounded-xl text-white shadow-[0_0_15px_rgba(220,38,38,0.3)]">
              <Film size={20} />
            </div>
            <span className="text-white font-black tracking-tighter text-xl italic uppercase">
              CINEMA<span className="text-red-600">PRO</span>
            </span>
          </div>
          <p className="text-xs text-gray-500 font-medium leading-relaxed">
            Най-модерната система за онлайн резервации на билети в България. Изживейте магията на седмото изкуство с премиум звук и картина.
          </p>
          
          {}
          <div className="flex gap-3 pt-2">
            {}
            <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-red-600 transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            {}
            <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-red-600 transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
            </a>
            {}
            <a href="#" className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-red-600 transition-all flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C22 8.68 22 12 22 12s0 3.32-.42 4.814c-.23.861-.907 1.538-1.768 1.768C18.32 19 12 19 12 19s-6.32 0-7.814-.418c-.861-.23-1.538-.907-1.768-1.768C2 15.32 2 12 2 12s0-3.32.418-4.814c.23-.861.907-1.538 1.768-1.768C5.68 5 12 5 12 5s6.32 0 7.812.418zM9.75 15.022L15.5 12 9.75 8.978v6.044z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>

        {}
        <div>
          <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 border-l-2 border-red-600 pl-2">
            Навигация
          </h4>
          <ul className="space-y-2.5 text-xs font-bold uppercase tracking-wider">
            <li>
              <Link to="/" className="hover:text-white transition-colors">Начало</Link>
            </li>
            <li>
              <Link to="/movies" className="hover:text-white transition-colors">Филми</Link>
            </li>
            <li>
              <Link to="/cinemas" className="hover:text-white transition-colors">Киносалони</Link>
            </li>
          </ul>
        </div>

        {}
        <div>
          <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 border-l-2 border-red-600 pl-2">
            Локации
          </h4>
          <ul className="space-y-2 text-xs font-semibold text-gray-500">
            <li className="hover:text-gray-300 transition-colors">София — Cinema City Paradise</li>
            <li className="hover:text-gray-300 transition-colors">Пловдив — Mall Plovdiv</li>
            <li className="hover:text-gray-300 transition-colors">Плевен — Panorama Mall</li>
            <li className="hover:text-gray-300 transition-colors">Варна — Delta Planet</li>
          </ul>
        </div>

        {}
        <div className="space-y-3 text-xs">
          <h4 className="text-white text-xs font-black uppercase tracking-widest mb-4 border-l-2 border-red-600 pl-2">
            Контакти
          </h4>
          <div className="flex items-center gap-2 text-gray-400">
            <Phone size={14} className="text-red-500 shrink-0" />
            <span className="font-bold">0700 12 345</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Mail size={14} className="text-red-500 shrink-0" />
            <span className="font-bold">support@cinemapro.bg</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <MapPin size={14} className="text-red-500 shrink-0" />
            <span>гр. София, бул. Черни връх 100</span>
          </div>
          <p className="text-[10px] text-gray-600 font-black uppercase tracking-wider pt-1">
            Работно време: Всеки ден от 10:00 - 23:30 ч.
          </p>
        </div>

      </div>

      {}
      <div className="max-w-6xl mx-auto border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
        <div className="text-[11px] text-gray-600 font-medium">
          © {currentYear} CINEMAPRO. Всички права запазени. Дипломен проект.
        </div>

        <div className="flex items-center gap-6 text-gray-600 text-[10px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-1.5 text-emerald-500/80">
            <ShieldCheck size={14} />
            <span>SSL Secured Checkout</span>
          </div>
          <div className="flex items-center gap-2 border-l border-white/5 pl-6 text-gray-500">
            <CreditCard size={14} />
            <span className="text-[9px]">VISA / MASTERCARD / APPLE PAY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;