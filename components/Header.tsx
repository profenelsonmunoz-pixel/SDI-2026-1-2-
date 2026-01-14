
import React, { useState } from 'react';

interface HeaderProps {
  selectedDate: string;
}

const Header: React.FC<HeaderProps> = ({ selectedDate }) => {
  const [imgError, setImgError] = useState(false);

  const formatDate = (dateStr: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    const date = new Date(dateStr + 'T00:00:00'); 
    return date.toLocaleDateString('es-ES', options);
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 backdrop-blur-md bg-white/90">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-xl shadow-sm border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
            {!imgError ? (
              <img 
                src="https://iensecan.edu.co/wp-content/uploads/2024/08/ESCUDO-IENSECAN-2020-2.png" 
                alt="Logo IENSECAN"
                className="max-w-full max-h-full object-contain"
                onError={() => setImgError(true)}
              />
            ) : (
              <i className="fa-solid fa-graduation-cap text-2xl text-blue-900"></i>
            )}
          </div>
          <div>
            <h1 className="text-blue-900 font-bold text-base md:text-xl leading-tight">IENSECAN</h1>
            <p className="text-slate-500 text-[10px] md:text-xs font-semibold uppercase tracking-wider">Desarrollo Institucional 2026</p>
          </div>
        </div>

        <div className="hidden sm:block text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jornada Actual</p>
          <p className="text-sm font-bold text-blue-800 capitalize">{formatDate(selectedDate)}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
