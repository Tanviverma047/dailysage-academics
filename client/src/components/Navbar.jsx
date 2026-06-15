import React from 'react';
import { Bell, Search, Settings, User } from 'lucide-react';

const Navbar = ({ user }) => {
  return (
    <header className="sticky top-0 z-30 w-full glass-nav border-b border-white/5 py-4 px-4 lg:px-8">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        
        {/* Search Bar - Desktop */}
        <div className="hidden md:flex items-center flex-1 max-w-md relative group">
          <Search className="absolute left-4 text-sage-500 group-focus-within:text-sage-300 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for lectures, papers, or faculty..."
            className="w-full bg-white/5 border border-white/5 pl-12 pr-4 py-2.5 rounded-2xl text-sage-100 placeholder-sage-600 focus:outline-none focus:border-sage-500/50 transition-all font-medium text-sm"
          />
        </div>

        <div className="md:hidden">
            <h1 className="text-lg font-bold font-serif tracking-widest text-sage-100">DAILY SAGE</h1>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 lg:gap-6">
          
          <button className="relative p-2.5 rounded-2xl bg-white/5 text-sage-400 hover:text-white transition-all border border-transparent hover:border-white/10 group">
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#1a2e1a] shadow-[0_0_8px_#10b981]" />
          </button>

          <button className="hidden sm:flex p-2.5 rounded-2xl bg-white/5 text-sage-400 hover:text-white transition-all border border-transparent hover:border-white/10">
            <Settings size={20} />
          </button>

          <div className="h-8 w-px bg-white/5 mx-2 hidden sm:block" />

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-2 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-sage-100 leading-tight group-hover:text-white transition-colors">{user.name}</p>
              <p className="text-[10px] font-bold text-sage-500 uppercase tracking-widest leading-none mt-1">{user.id}</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-sage-gradient p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
               <div className="w-full h-full rounded-[15px] bg-sage-950 flex items-center justify-center text-sage-400 overflow-hidden">
                    <User size={20} />
               </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
