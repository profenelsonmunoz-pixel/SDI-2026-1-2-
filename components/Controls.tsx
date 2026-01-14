
import React from 'react';

interface ControlsProps {
  selectedDate: string;
  changeDay: (date: string) => void;
  currentTime: number;
  isSimulating: boolean;
  setIsSimulating: (sim: boolean) => void;
  onTimeChange: (val: number) => void;
}

const minutesToTime = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
};

const Controls: React.FC<ControlsProps> = ({ 
  selectedDate, 
  changeDay, 
  currentTime, 
  isSimulating, 
  setIsSimulating,
  onTimeChange 
}) => {
  const startLimit = selectedDate === "2026-01-14" ? 410 : 470;

  return (
    <div className="bg-slate-100/80 border-b border-slate-200 py-6 sticky top-[68px] md:top-[80px] z-40 backdrop-blur-sm">
      <div className="container mx-auto px-4 max-w-4xl space-y-6">
        
        {/* Day Selector Tabs */}
        <div className="flex justify-center p-1.5 bg-slate-200/50 rounded-2xl w-fit mx-auto border border-white/50 shadow-inner">
          <button 
            onClick={() => changeDay("2026-01-13")}
            className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              selectedDate === "2026-01-13" 
              ? "bg-white text-blue-900 shadow-lg scale-105 border border-slate-100" 
              : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/40"
            }`}
          >
            Martes 13
          </button>
          <button 
            onClick={() => changeDay("2026-01-14")}
            className={`px-8 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              selectedDate === "2026-01-14" 
              ? "bg-white text-blue-900 shadow-lg scale-105 border border-slate-100" 
              : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/40"
            }`}
          >
            Miércoles 14
          </button>
        </div>

        {/* Simulation Dashboard */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-4 w-full lg:w-auto">
              <div className="bg-slate-900 text-white px-5 py-2 rounded-xl flex items-center gap-3 shadow-lg shadow-blue-200">
                <i className={`fa-solid fa-clock text-amber-400 ${isSimulating ? 'animate-spin-slow' : ''}`}></i>
                <span className="text-lg font-black tracking-tight tabular-nums">
                  {minutesToTime(currentTime)}
                </span>
              </div>
              <button 
                onClick={() => setIsSimulating(!isSimulating)}
                className={`flex-grow lg:flex-grow-0 px-6 py-2 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 ${
                  isSimulating 
                  ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-100' 
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-100'
                }`}
              >
                <i className={`fa-solid ${isSimulating ? 'fa-pause' : 'fa-play'} mr-2`}></i>
                {isSimulating ? 'Pausar' : 'Simular Jornada'}
              </button>
            </div>

            <div className="w-full flex-grow flex items-center gap-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase whitespace-nowrap">
                {selectedDate === "2026-01-14" ? "06:50" : "07:50"} AM
              </span>
              <div className="relative w-full group">
                <input 
                  type="range" 
                  min={startLimit} 
                  max="850" 
                  value={currentTime} 
                  onChange={(e) => onTimeChange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600 group-hover:bg-slate-300 transition-colors"
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase whitespace-nowrap">02:10 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;
