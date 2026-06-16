import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, CreditCard, Calendar, User, Loader2, X } from 'lucide-react';

const PaymentModal = ({ isOpen, onClose, onSuccess, totalPrice, movieTitle, seats }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [isFlipped, setIsFlipped] = useState(false); 
  
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const steps = [
    "Установяване на сигурна SSL връзка с банката...",
    "Проверка на автентичността на картата...",
    "Обработка на трансакцията и авторизация...",
    "Успешно плащане! Финализиране на билетите..."
  ];

  useEffect(() => {
    let interval;
    if (paymentLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => {
          if (prev < steps.length - 1) return prev + 1;
          clearInterval(interval);
          return prev;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [paymentLoading]);

  if (!isOpen) return null;

  
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
    setCardNumber(formatted);
  };

  
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.substring(0, 4);
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setExpiry(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setPaymentLoading(true);

    
    setTimeout(() => {
      setPaymentLoading(false);
      onSuccess(); 
    }, 3200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#111] border border-white/10 w-full max-w-xl rounded-3xl p-6 md:p-8 relative shadow-[0_0_50px_rgba(220,38,38,0.15)] overflow-hidden"
      >
        {}
        {!paymentLoading && (
          <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        )}

        {}
        {paymentLoading ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="relative mb-8">
              <Loader2 className="text-red-600 animate-spin" size={64} strokeWidth={1.5} />
              <Lock className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white" size={20} />
            </div>
            <h3 className="text-2xl font-black italic uppercase text-white mb-2 tracking-tight">Сигурно плащане</h3>
            <p className="text-red-500 font-mono text-sm max-w-xs h-12 transition-all duration-300">
              {steps[loadingStep]}
            </p>
            <div className="w-48 bg-white/5 h-1 rounded-full mt-6 overflow-hidden">
              <motion.div 
                className="bg-red-600 h-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.2, ease: "linear" }}
              />
            </div>
          </div>
        ) : (
          
          <>
            <div className="mb-6">
              <div className="flex items-center gap-2 text-red-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                <ShieldCheck size={14} /> CinemaPro Secure Gateway
              </div>
              <h2 className="text-2xl font-black italic uppercase text-white">Онлайн Плащане</h2>
              <p className="text-xs text-gray-400 mt-1">
                Купувате {seats.length} места за <span className="text-white font-bold">{movieTitle}</span>
              </p>
            </div>

            {}
            <div className="w-full h-48 perspective mb-8">
              <motion.div 
                className="w-full h-full relative duration-700 preserve-3d"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {}
                <div className="absolute inset-0 bg-linear-to-br from-red-700 to-red-950 p-6 rounded-2xl flex flex-col justify-between backface-hidden shadow-xl border border-red-500/30">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-9 bg-amber-400/80 rounded-md opacity-80 backdrop-blur-xs"></div> {}
                    <span className="text-white font-black italic text-lg tracking-tighter">VISA</span>
                  </div>
                  <div className="text-xl md:text-2xl font-mono text-white tracking-[0.15em] py-2">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[8px] uppercase text-red-300 font-bold tracking-widest">Картодържател</p>
                      <p className="text-sm font-mono text-white uppercase tracking-wider truncate max-w-[280px]">
                        {cardName || 'IVAN IVANOV'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] uppercase text-red-300 font-bold tracking-widest">Валидност</p>
                      <p className="text-sm font-mono text-white tracking-wider">{expiry || 'MM/YY'}</p>
                    </div>
                  </div>
                </div>

                {}
                <div className="absolute inset-0 bg-linear-to-br from-red-950 to-black p-6 rounded-2xl flex flex-col justify-between backface-hidden shadow-xl border border-white/5" style={{ transform: 'rotateY(180deg)' }}>
                  <div className="w-full h-10 bg-black -mx-6 mt-2"></div> {}
                  <div className="flex justify-end items-center gap-3 mt-4">
                    <span className="text-[9px] uppercase text-gray-500 font-bold">CVV код</span>
                    <div className="bg-white text-black px-3 py-1.5 font-mono text-sm font-bold rounded-sm tracking-wider w-14 text-center">
                      {cvv || '•••'}
                    </div>
                  </div>
                  <div className="text-[8px] text-gray-600 font-mono leading-tight">
                    * Тази карта е защитена чрез CinemaPro виртуален тестов портфейл. Никакви реални средства няма да бъдат изтеглени от сметката Ви.
                  </div>
                </div>
              </motion.div>
            </div>

            {}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1.5 pl-2">Номер на картата</label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input 
                    type="text" required placeholder="0000 0000 0000 0000"
                    value={cardNumber} onChange={handleCardNumberChange}
                    className="w-full bg-black/40 border border-white/10 outline-none py-3.5 pl-12 pr-4 rounded-xl text-sm font-bold focus:border-red-600 transition-all text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1.5 pl-2">Име върху картата (на латиница)</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                  <input 
                    type="text" required placeholder="IVAN IVANOV"
                    value={cardName} onChange={(e) => setCardName(e.target.value.toUpperCase())}
                    className="w-full bg-black/40 border border-white/10 outline-none py-3.5 pl-12 pr-4 rounded-xl text-sm font-bold focus:border-red-600 transition-all text-white uppercase font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1.5 pl-2">Валидност</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <input 
                      type="text" required placeholder="MM/YY"
                      value={expiry} onChange={handleExpiryChange}
                      className="w-full bg-black/40 border border-white/10 outline-none py-3.5 pl-12 pr-4 rounded-xl text-sm font-bold focus:border-red-600 transition-all text-white font-mono text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black uppercase tracking-widest text-gray-500 mb-1.5 pl-2">CVC / CVV код</label>
                  <input 
                    type="password" required placeholder="123" maxLength="3"
                    value={cvv} 
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                    onFocus={() => setIsFlipped(true)} 
                    onBlur={() => setIsFlipped(false)}  
                    className="w-full bg-black/40 border border-white/10 outline-none py-3.5 px-4 rounded-xl text-sm font-bold focus:border-red-600 transition-all text-white font-mono text-center tracking-widest"
                  />
                </div>
              </div>

              {}
              <button 
                type="submit"
                className="w-full bg-red-600 text-white py-4 rounded-xl font-black uppercase tracking-wider text-xs hover:bg-red-700 transition-all mt-6 shadow-[0_10px_20px_rgba(220,38,38,0.2)] flex items-center justify-center gap-2"
              >
                <Lock size={14} /> Плати Сигурно {totalPrice.toFixed(2)} €
              </button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default PaymentModal;