import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Clock, 
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Calendar,
  FileText
} from 'lucide-react';

const Dashboard = () => {
  // Enhanced Summary Data
  const stats = [
    { label: 'Attendance', value: '78.4%', sub: '+2.1% from last month', icon: TrendingUp, color: 'text-emerald-400', trend: 'up' },
    { label: 'Internal Score', value: '8.4/10', sub: 'Class Average: 7.2', icon: CheckCircle2, color: 'text-sage-400', trend: 'neutral' },
    { label: 'Lectures Remaining', value: '42', sub: '6 Credits this Week', icon: Clock, color: 'text-blue-400', trend: 'down' },
  ];

  const upcomingLectures = [
    { subject: 'Operating Systems', time: '12:00 PM', room: 'Lab 204', faculty: 'Prof. Miller', type: 'Laboratory' },
    { subject: 'Cloud Computing', time: '02:00 PM', room: 'Hall A', faculty: 'Dr. Gupta', type: 'Lecture' },
    { subject: 'Advanced Mathematics', time: '04:00 PM', room: 'Room 302', faculty: 'Prof. Sharma', type: 'Seminar' },
  ];

  const announcements = [
    { title: 'Project Submission', date: 'Due tomorrow', tag: 'High Priority', color: 'bg-red-500/20 text-red-400' },
    { title: 'Campus Placements', date: 'Register by May 5', tag: 'Opportunity', color: 'bg-emerald-500/20 text-emerald-400' },
  ];

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Hero Welcome */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-5xl font-black text-sage-100 tracking-tight leading-none">
            Welcome back, <span className="text-sage-500">Tanvi</span> 👋
          </h2>
          <p className="text-sage-400 mt-4 text-lg font-medium opacity-80 max-w-xl">
            You have <span className="text-sage-100">3 lectures</span> remaining today. 
            Your assignment for Cloud Computing is due in <span className="text-sage-100">6 hours</span>.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <p className="text-sage-100 font-bold text-lg">Monday, 27 April</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-xs text-sage-500 uppercase tracking-[0.2em] font-bold">Session Active • VI Sem</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-8 rounded-[2rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-sage-500 text-xs font-black uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-4xl font-extrabold mt-3 text-sage-100 tracking-tight">{stat.value}</h3>
                <p className="text-xs mt-3 font-bold text-sage-400 flex items-center gap-1.5">
                   <TrendingUp size={12} className={stat.trend === 'up' ? 'text-emerald-500' : 'text-red-500'} />
                   {stat.sub}
                </p>
              </div>
              <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 ${stat.color}`}>
                <stat.icon size={26} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Schedule */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Calendar size={24} className="text-sage-500" />
              Daily Schedule
            </h3>
            <button className="text-sage-500 hover:text-white transition-all flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
              Full Timetable <ArrowRight size={16} />
            </button>
          </div>
          
          <div className="space-y-4">
            {upcomingLectures.map((lec, i) => (
              <div key={i} className="glass-card p-6 rounded-3xl group flex items-center justify-between border-transparent hover:border-sage-500/30">
                <div className="flex items-center gap-6">
                  <div className="p-4 rounded-2xl bg-white/5 text-sage-100 font-bold text-center min-w-[80px]">
                    <p className="text-xs text-sage-500 uppercase">Starts</p>
                    <p className="text-lg">{lec.time.split(' ')[0]}</p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-sage-50 mb-1">{lec.subject}</h4>
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-sage-500 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-sage-500" /> {lec.faculty}
                        </span>
                        <span className="text-xs font-bold text-sage-600 px-2 py-0.5 rounded-lg border border-white/5 bg-white/5">
                            {lec.room}
                        </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-sage-500/10 text-sage-400 border border-sage-500/20">
                        {lec.type}
                    </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="glass-card p-8 rounded-[2.5rem] bg-sage-gradient border-none relative overflow-hidden group min-h-[300px] flex flex-col items-center justify-center text-center">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                <div className="relative z-10">
                    <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur-3xl border border-white/10 group-hover:scale-110 transition-transform duration-500">
                        <FileText size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-tight">Exam Portal 2026</h3>
                    <p className="text-sage-400 text-sm mt-3 font-medium leading-relaxed">
                        Semester VI Examination applications are now active. 
                        Complete your registration to avoid late fees.
                    </p>
                    <button className="mt-8 bg-white text-sage-950 px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                        Apply Now
                    </button>
                </div>
            </div>

            <div className="space-y-4 px-2">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-sage-600">Marketplace Headlines</p>
                {announcements.map((ann, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl border border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
                        <div>
                            <p className="text-sm font-bold text-sage-100 group-hover:text-sage-400 transition-colors">{ann.title}</p>
                            <p className="text-[10px] text-sage-600 mt-1 uppercase font-bold tracking-widest">{ann.date}</p>
                        </div>
                        <span className={`text-[9px] px-2 py-0.5 rounded-md font-black uppercase tracking-tighter ${ann.color}`}>
                            {ann.tag}
                        </span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
