import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  User, 
  CheckCircle, 
  Clock,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Timetable = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const lectures = [
    { 
      id: 1, 
      subject: "Data Structures", 
      faculty: "Dr. Sharma", 
      time: "10:00 AM - 11:30 AM", 
      room: "Lab 204", 
      status: "Completed",
      day: "Monday"
    },
    { 
      id: 2, 
      subject: "Operating Systems", 
      faculty: "Prof. Miller", 
      time: "12:00 PM - 01:30 PM", 
      room: "Room 102", 
      status: "Pending",
      day: "Monday"
    },
    { 
      id: 3, 
      subject: "Cloud Computing", 
      faculty: "Dr. Gupta", 
      time: "02:00 PM - 03:30 PM", 
      room: "Hall A", 
      status: "Pending",
      day: "Monday"
    },
    { 
      id: 4, 
      subject: "Web Development", 
      faculty: "Prof. White", 
      time: "09:00 AM - 10:30 AM", 
      room: "Lab 101", 
      status: "Pending",
      day: "Tuesday"
    }
  ];

  const filteredLectures = lectures.filter(l => l.day === selectedDay);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-sage-100 font-serif">Weekly Schedule</h2>
        <p className="text-sage-400 mt-1">Manage and track your academic lectures.</p>
      </div>

      {/* Day Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`
              px-6 py-3 rounded-2xl font-bold transition-all min-w-max
              ${selectedDay === day 
                ? 'bg-sage-600/20 text-sage-100 border border-sage-500/50 shadow-[0_0_15px_#52785233]' 
                : 'text-sage-400 hover:text-sage-100 bg-white/5'}
            `}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredLectures.length > 0 ? (
          filteredLectures.map((lec, i) => (
            <div 
                key={lec.id} 
                className="glass-card p-6 rounded-3xl animate-slide-up"
                style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <div className={`
                        w-16 h-16 rounded-2xl flex flex-col items-center justify-center
                        ${lec.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-sage-500/10 text-sage-400'}
                    `}>
                        <Clock size={20} />
                        <span className="text-[10px] font-bold mt-1 uppercase tracking-tighter">
                            {lec.time.split(' ')[0]}
                        </span>
                    </div>
                    
                    <div>
                        <h4 className="text-xl font-bold text-sage-100">{lec.subject}</h4>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2">
                            <span className="flex items-center gap-1.5 text-sage-400 text-sm">
                                <User size={14} className="text-sage-500" />
                                {lec.faculty}
                            </span>
                            <span className="flex items-center gap-1.5 text-sage-400 text-sm">
                                <MapPin size={14} className="text-sage-500" />
                                {lec.room}
                            </span>
                            <span className="flex items-center gap-1.5 text-sage-400 text-sm font-medium">
                                <Clock size={14} className="text-sage-500" />
                                {lec.time}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-4 md:pt-0">
                    <div className="flex flex-col items-end">
                        <span className={`
                            text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded-lg
                            ${lec.status === 'Completed' ? 'text-emerald-400 bg-emerald-500/10' : 'text-sage-500 bg-white/5'}
                        `}>
                            {lec.status}
                        </span>
                    </div>
                    
                    {/* Faculty Interaction Mockup */}
                    {lec.status !== 'Completed' ? (
                        <button className="bg-sage-600/20 hover:bg-sage-600/40 text-sage-100 p-3 rounded-2xl transition-colors group">
                            <CheckCircle size={22} className="group-hover:scale-110 transition-transform" />
                        </button>
                    ) : (
                        <div className="text-emerald-400 p-3">
                             <CheckCircle size={22} fill="currentColor" fillOpacity={0.1} />
                        </div>
                    )}
                    <button className="text-sage-600 hover:text-sage-400 p-2">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="glass-card p-20 rounded-3xl text-center">
            <Calendar size={48} className="mx-auto text-sage-700 mb-4 opacity-50" />
            <h3 className="text-xl font-bold text-sage-400">No lectures scheduled for {selectedDay}</h3>
            <p className="text-sage-500 mt-1">Enjoy your free time or use the library!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Timetable;
