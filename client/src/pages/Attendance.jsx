import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  TrendingDown,
  Info
} from 'lucide-react';

const Attendance = () => {
  const attendanceData = {
    total: 148,
    attended: 122,
    percent: 82.4,
    subjects: [
      { name: "Advanced Mathematics", attended: 28, total: 32, percent: 87.5, color: 'from-blue-500 to-sage-500' },
      { name: "Data Structures", attended: 30, total: 32, percent: 93.7, color: 'from-emerald-500 to-teal-500' },
      { name: "Operating Systems", attended: 22, total: 32, percent: 68.7, color: 'from-red-500 to-orange-500' },
      { name: "Cloud Computing", attended: 20, total: 24, percent: 83.3, color: 'from-purple-500 to-pink-500' },
      { name: "Business Comm.", attended: 22, total: 28, percent: 78.5, color: 'from-amber-400 to-orange-600' }
    ]
  };

  const target = 75;
  const isMeetingCriteria = attendanceData.percent >= target;
  const classesNeeded = Math.ceil((0.75 * attendanceData.total - attendanceData.attended) / 0.25);
  const classesRequired = classesNeeded > 0 ? classesNeeded : 0;

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-sage-100 tracking-tight">Attendance Analytics</h2>
          <p className="text-sage-400 mt-3 text-lg">Detailed tracking for Semester VI performance.</p>
        </div>
        <div className="bg-white/5 border border-white/5 px-6 py-3 rounded-2xl">
            <p className="text-[10px] font-black text-sage-600 uppercase tracking-widest leading-none">Last Updated</p>
            <p className="text-sage-300 font-bold mt-1">2 hours ago</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Aggregated View */}
        <div className="lg:col-span-4 space-y-8">
            <div className="glass-card p-10 rounded-[3rem] flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-sage-gradient opacity-10" />
                
                <div className="relative w-56 h-56 flex items-center justify-center mb-8">
                    <svg className="w-full h-full -rotate-90">
                        <circle 
                            cx="112" cy="112" r="100" 
                            stroke="rgba(255,255,255,0.03)" 
                            strokeWidth="16" fill="transparent" 
                        />
                        <circle 
                            cx="112" cy="112" r="100" 
                            stroke="url(#gradient)" 
                            strokeWidth="16" fill="transparent" 
                            strokeDasharray={628.31}
                            strokeDashoffset={628.31 - (628.31 * attendanceData.percent / 100)}
                            strokeLinecap="round"
                            className="transition-all duration-1500 ease-in-out"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="100%" stopColor="#527852" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-6xl font-black text-white tracking-tighter">{Math.floor(attendanceData.percent)}%</span>
                        <span className="text-[10px] text-sage-500 uppercase font-black tracking-[0.3em] mt-2">Aggregate</span>
                    </div>
                </div>

                <div className={`
                    flex items-center gap-3 px-6 py-3 rounded-2xl mb-8 font-black text-xs uppercase tracking-widest
                    ${isMeetingCriteria ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}
                `}>
                    {isMeetingCriteria ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                    {isMeetingCriteria ? 'Target Cleared' : 'Below Target'}
                </div>

                {!isMeetingCriteria && (
                    <div className="p-6 rounded-[2rem] bg-white/5 border border-white/5 w-full">
                        <p className="text-xs font-black text-sage-600 uppercase tracking-widest">Classes Required</p>
                        <p className="text-5xl font-black text-sage-100 mt-2">{classesRequired}</p>
                        <p className="text-[10px] text-sage-500 mt-3 font-bold">Needed for mandatory 75% threshold</p>
                    </div>
                )}
            </div>
            
            <div className="glass-card p-8 rounded-3xl space-y-6">
                <h4 className="font-bold text-sage-100 text-lg">Statistical insight</h4>
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-sage-500 font-bold">Total Classes</span>
                        <span className="text-white font-black">{attendanceData.total}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-sage-500 font-bold">Attended</span>
                        <span className="text-white font-black">{attendanceData.attended}</span>
                    </div>
                    <div className="h-px bg-white/5" />
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-sage-500 font-bold">Leaves Used</span>
                        <span className="text-white font-black">4</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Breakdown Table */}
        <div className="lg:col-span-8 flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-sage-100 flex items-center gap-3">
                <Info size={24} className="text-sage-500" />
                Subject Performance
            </h3>
            
            <div className="grid gap-4">
                {attendanceData.subjects.map((sub, i) => (
                    <div key={i} className="glass-card p-6 rounded-[2rem] group hover:bg-white/[0.03]">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                    <h4 className="text-lg font-bold text-sage-100">{sub.name}</h4>
                                    <span className={`text-sm font-black ${sub.percent >= 75 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {sub.percent}%
                                    </span>
                                </div>
                                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full transition-all duration-1500 bg-gradient-to-r ${sub.color}`}
                                        style={{ width: `${sub.percent}%` }}
                                    />
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-8 justify-between md:justify-end border-t md:border-t-0 pt-4 md:pt-0">
                                <div className="text-right">
                                    <p className="text-[10px] text-sage-600 uppercase font-black tracking-widest leading-none">Record</p>
                                    <p className="text-2xl font-black text-sage-100 mt-1">{sub.attended}<span className="text-sage-600 text-sm font-bold">/{sub.total}</span></p>
                                </div>
                                
                                <div className={`p-4 rounded-2xl ${sub.percent >= 75 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                                    {sub.percent >= 75 ? <CheckCircle2 size={24} /> : <TrendingDown size={24} />}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
