import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UserCheck, 
  Calendar, 
  FileText, 
  Library, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const Sidebar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', icon: UserCheck },
    { id: 'timetable', label: 'Lectures', icon: Calendar },
    { id: 'exams', label: 'Exam Portal', icon: FileText },
    { id: 'library', label: 'E-Library', icon: Library },
  ];

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 right-6 z-50 p-3 glass-card rounded-2xl text-sage-100 shadow-2xl"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/80 backdrop-blur-md z-40 animate-fade-in"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 glass-nav border-r border-white/5
        transform transition-all duration-500 ease-[cubic-bezier(0.4, 0, 0.2, 1)]
        flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full py-10 px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sage-gradient rounded-2xl flex items-center justify-center shadow-lg transform -rotate-6">
                    <span className="text-white font-black text-xl">D</span>
                </div>
                <div>
                    <h1 className="text-2xl font-black font-serif tracking-tighter text-sage-100 leading-none">
                      Daily<span className="text-sage-500">Sage</span>
                    </h1>
                    <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-sage-600 mt-1">Academics 2.0</p>
                </div>
            </div>
          </div>

          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-sage-700 mb-6 px-1">Navigation</p>
          
          <nav className="flex-1 space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setIsOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                    ${isActive 
                      ? 'bg-sage-600/10 text-sage-100 border border-white/5 shadow-[0_10px_30px_-10px_rgba(82,120,82,0.3)]' 
                      : 'text-sage-500 hover:text-sage-300 hover:bg-white/5 border border-transparent'}
                  `}
                >
                  <Icon size={20} className={`transition-transform duration-300 ${isActive ? 'text-sage-400 scale-110' : 'group-hover:scale-110'}`} />
                  <span className="font-bold text-sm tracking-tight">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-sage-500 shadow-[0_0_10px_#527852]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-8 border-t border-white/5 space-y-4">
             <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-[10px] font-black text-white uppercase tracking-widest leading-none">Storage Used</p>
                <div className="w-full bg-white/10 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div className="bg-sage-500 h-full w-[65%]" />
                </div>
                <p className="text-[9px] text-sage-600 mt-2 font-bold uppercase tracking-tighter">1.2GB of 2GB cloud limit</p>
             </div>
             
             <button className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-all font-bold text-xs uppercase tracking-widest">
                <LogOut size={16} />
                <span>Sign Out</span>
             </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
