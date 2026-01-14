
import React from 'react';
import { ProcessedActivity } from '../types';

interface TimelineProps {
  activities: ProcessedActivity[];
  expandedId: number | null;
  setExpandedId: (id: number | null) => void;
}

const Timeline: React.FC<TimelineProps> = ({ activities, expandedId, setExpandedId }) => {
  return (
    <div className="relative space-y-8 py-4">
      {/* Central Line */}
      <div className="absolute left-6 md:left-8 top-0 bottom-0 w-1 bg-slate-200 rounded-full"></div>

      {activities.map((item) => {
        const isCurrent = item.status === 'current';
        const isCompleted = item.status === 'completed';
        const isExpanded = expandedId === item.id;

        return (
          <div 
            key={item.id} 
            className={`relative pl-14 md:pl-20 transition-all duration-500 group ${
              isCompleted ? 'opacity-50 grayscale-[0.5]' : 'opacity-100'
            }`}
          >
            {/* Connector Point */}
            <div className={`absolute left-4 md:left-6 top-6 w-5 h-5 md:w-6 md:h-6 rounded-full border-4 z-10 transition-all duration-300 transform -translate-x-1/2 flex items-center justify-center
              ${isCurrent 
                ? 'bg-amber-500 border-blue-900 scale-125 shadow-lg shadow-amber-200' 
                : isCompleted 
                  ? 'bg-slate-400 border-slate-200' 
                  : 'bg-white border-blue-600'
              }`}
            >
              {isCompleted && <i className="fa-solid fa-check text-[10px] text-white"></i>}
              {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>}
            </div>

            {/* Activity Card */}
            <div 
              onClick={() => setExpandedId(isExpanded ? null : item.id)}
              className={`bg-white rounded-2xl p-5 md:p-6 border cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-slate-200 relative group
              ${isCurrent 
                ? 'border-blue-600 ring-4 ring-blue-50 shadow-lg' 
                : 'border-slate-100'
              }
              ${item.type === 'break' ? 'bg-amber-50/40 border-amber-100' : ''}
              `}
            >
              {/* Badge & Meta */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg shadow-sm
                    ${item.type === 'break' ? 'bg-amber-200 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                    {item.startTime} - {item.endTime}
                  </span>
                  {isCurrent && (
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-red-600 animate-pulse bg-red-50 px-2 py-0.5 rounded-md border border-red-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                      EN VIVO
                    </span>
                  )}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                  <i className="fa-solid fa-location-dot"></i>
                  {item.location}
                </div>
              </div>

              {/* Title & Leader */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex-grow">
                  <h3 className={`text-lg md:text-xl font-bold mb-1 leading-tight transition-colors ${
                    item.type === 'break' ? 'text-amber-800' : 'text-slate-800'
                  }`}>
                    {item.activity}
                    {item.link && (
                      <a 
                        href={item.link} 
                        target="_blank" 
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center px-2 py-0.5 ml-3 text-[10px] font-bold bg-red-600 text-white rounded hover:bg-red-700 shadow-sm"
                      >
                        <i className="fa-solid fa-file-pdf mr-1"></i> PDF
                      </a>
                    )}
                  </h3>
                  {item.leader && (
                    <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                      <span className="text-slate-400 font-bold uppercase text-[9px]">Líder:</span>
                      <span className="text-blue-700/80">{item.leader}</span>
                    </div>
                  )}
                </div>
                <div className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                  <i className="fa-solid fa-chevron-down text-slate-300"></i>
                </div>
              </div>

              {/* Expandable Details */}
              <div className={`overflow-hidden transition-all duration-300 ${
                isExpanded ? 'max-h-[500px] opacity-100 mt-6 pt-6 border-t border-slate-100' : 'max-h-0 opacity-0'
              }`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-l-2 border-slate-300 pl-2">Observaciones</h4>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      {item.observations || "Sin observaciones adicionales para esta sesión."}
                    </p>
                  </div>
                  {item.product && (
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <h4 className="text-[10px] font-black text-blue-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <i className="fa-solid fa-clipboard-check text-blue-600"></i>
                        Productos Esperados
                      </h4>
                      <div className="text-xs text-slate-700 whitespace-pre-line leading-relaxed font-medium">
                        {item.product}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Timeline;
