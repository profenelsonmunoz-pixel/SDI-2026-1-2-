
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { scheduleData } from './data';
import { ProcessedActivity } from './types';
import Header from './components/Header';
import Controls from './components/Controls';
import Timeline from './components/Timeline';
import Assistant from './components/Assistant';

const timeToMinutes = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState("2026-01-13");
  const [currentTime, setCurrentTime] = useState(470); // Default 7:50 AM
  const [isSimulating, setIsSimulating] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Simulation loop
  useEffect(() => {
    let interval: number;
    if (isSimulating) {
      interval = window.setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 14 * 60 + 30) { // Stop at 2:30 PM
            setIsSimulating(false);
            return prev;
          }
          return prev + 1;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const changeDay = useCallback((date: string) => {
    setSelectedDate(date);
    setExpandedId(null);
    setIsSimulating(false);
    if (date === "2026-01-13") setCurrentTime(470);
    else setCurrentTime(410);
  }, []);

  const processedSchedule = useMemo(() => {
    const filtered = scheduleData.filter(item => item.date === selectedDate);
    return filtered.map(item => {
      const start = timeToMinutes(item.startTime);
      const end = timeToMinutes(item.endTime);
      
      let status: 'upcoming' | 'current' | 'completed' = 'upcoming';
      if (currentTime >= end) status = 'completed';
      else if (currentTime >= start && currentTime < end) status = 'current';

      return { ...item, status, startMin: start, endMin: end } as ProcessedActivity;
    });
  }, [currentTime, selectedDate]);

  const currentActivity = processedSchedule.find(i => i.status === 'current');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
      <Header selectedDate={selectedDate} />
      
      <Controls 
        selectedDate={selectedDate} 
        changeDay={changeDay} 
        currentTime={currentTime} 
        isSimulating={isSimulating}
        setIsSimulating={setIsSimulating}
        onTimeChange={setCurrentTime}
      />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        {currentActivity ? (
          <div className="mb-10 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-2xl p-6 text-white shadow-2xl border-l-8 border-amber-500 animate-pulse-slow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500 text-blue-900 mb-3 uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-blue-900 mr-2 animate-ping"></span>
                  Sesión en Curso
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold mb-2 leading-tight">{currentActivity.activity}</h2>
                <div className="flex items-center gap-4 text-blue-100 font-medium">
                  <p className="flex items-center gap-1.5">
                    <i className="fa-solid fa-user-tie text-amber-400"></i>
                    {currentActivity.leader || "Responsable General"}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <i className="fa-solid fa-location-dot text-amber-400"></i>
                    {currentActivity.location}
                  </p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <div className="text-3xl font-light tracking-tighter tabular-nums">
                  {currentActivity.startTime} - {currentActivity.endTime}
                </div>
                <div className="text-xs uppercase tracking-widest text-blue-300 mt-1">Horario de Actividad</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-10 p-8 bg-white/50 backdrop-blur rounded-2xl text-center border-2 border-dashed border-slate-200">
            <i className="fa-solid fa-clock-rotate-left text-4xl text-slate-300 mb-3 block"></i>
            <p className="text-slate-500 font-medium italic">
              {currentTime < (selectedDate === "2026-01-14" ? 420 : 480) 
                ? "Preparando motores... la jornada aún no ha iniciado." 
                : "La jornada institucional ha concluido por el día de hoy."}
            </p>
          </div>
        )}

        <Timeline 
          activities={processedSchedule} 
          expandedId={expandedId} 
          setExpandedId={setExpandedId} 
        />
      </main>

      <footer className="bg-white border-t border-slate-200 pt-10 pb-16 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
            <div className="md:col-span-2">
              <h3 className="text-blue-900 font-bold text-xl mb-4">I.E. Nuestra Señora de la Candelaria</h3>
              <p className="text-slate-600 mb-2 flex items-start gap-2">
                <i className="fa-solid fa-location-dot text-amber-600 mt-1"></i>
                Calle 10 # 7-06 Parque Principal, Candelaria, Valle del Cauca, Colombia
              </p>
              <p className="text-slate-600 flex items-center gap-2">
                <i className="fa-solid fa-id-card text-amber-600"></i>
                NIT: 891380219-8
              </p>
            </div>
            <div className="border-t md:border-t-0 md:border-l border-slate-200 md:pl-8 pt-6 md:pt-0">
              <h4 className="font-semibold text-blue-800 mb-3 uppercase text-xs tracking-widest">Desarrollo Web</h4>
              <p className="text-sm text-slate-700 font-medium mb-1">Nelson Muñoz</p>
              <p className="text-xs text-slate-500 mb-4 italic">Webmaster IENSECAN</p>
              <a href="mailto:profenelsonmunoz@iensecan.edu.co" className="text-blue-600 hover:text-blue-800 transition-colors text-sm flex items-center gap-2">
                <i className="fa-solid fa-envelope"></i>
                Contactar soporte
              </a>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 text-slate-400 text-xs uppercase tracking-widest font-medium">
            &copy; 2026 IENSECAN - Todos los derechos reservados
          </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
