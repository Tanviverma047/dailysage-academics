import React, { useState } from 'react';
import { Plus, Users, Calendar, Upload, CheckCircle2, ChevronRight, BarChart3 } from 'lucide-react';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('lectures');

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-sage-100 font-serif">Faculty Dashboard</h2>
          <p className="text-sage-400 mt-1">Management console for lectures and resources.</p>
        </div>
        <button className="btn-premium">
            <Plus size={18} /> Schedule New Lecture
        </button>
      </div>

       <div className="flex gap-4 border-b border-white/5 pb-px">
          {['lectures', 'attendance', 'papers'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`
                    px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all relative
                    ${activeTab === tab ? 'text-sage-100' : 'text-sage-500 hover:text-sage-300'}
                `}
              >
                  {tab}
                  {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-sage-500 rounded-t-full shadow-[0_0_10px_#527852]" />
                  )}
              </button>
          ))}
       </div>

       {activeTab === 'lectures' && (
           <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="glass-card p-6 rounded-3xl">
                        <p className="text-[10px] font-bold text-sage-500 uppercase tracking-widest">Today's Load</p>
                        <h4 className="text-2xl font-black text-sage-100 mt-1">4 Lectures</h4>
                    </div>
                     <div className="glass-card p-6 rounded-3xl">
                        <p className="text-[10px] font-bold text-sage-500 uppercase tracking-widest">Total Students</p>
                        <h4 className="text-2xl font-black text-sage-100 mt-1">1,240</h4>
                    </div>
                </div>

                <div className="glass-card rounded-3xl overflow-hidden">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-white/5 text-[10px] font-black text-sage-500 uppercase tracking-[0.2em]">
                                <th className="px-6 py-4">Lecture ID</th>
                                <th className="px-6 py-4">Subject</th>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Students</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[1, 2, 3].map(i => (
                                <tr key={i} className="hover:bg-white/[0.02] transition-colors cursor-pointer group">
                                    <td className="px-6 py-6 font-mono text-xs text-sage-500">L-0402{i}</td>
                                    <td className="px-6 py-6 font-bold text-sage-100">Advanced Mathematics III</td>
                                    <td className="px-6 py-6 text-sm text-sage-400">10:00 AM - 11:30 AM</td>
                                    <td className="px-6 py-6 text-sm text-sage-400">42/45</td>
                                    <td className="px-6 py-6">
                                        <span className="text-[10px] font-bold bg-sage-500/10 text-sage-400 px-2 py-1 rounded-lg uppercase">Scheduled</span>
                                    </td>
                                    <td className="px-6 py-6 text-right">
                                        <button className="text-sage-500 group-hover:text-sage-100 p-2"><ChevronRight size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
           </div>
       )}

       {activeTab === 'papers' && (
           <div className="glass-card p-12 rounded-3xl border-dashed border-2 border-sage-800 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 rounded-full bg-sage-500/10 text-sage-400 flex items-center justify-center mb-6">
                    <Upload size={32} />
                </div>
                <h3 className="text-xl font-bold text-sage-100">Upload Academic Resources</h3>
                <p className="text-sage-500 mt-2 max-w-sm">Drag and drop PDFs of previous year question papers or lecture notes directly here.</p>
                <div className="mt-8 flex gap-4">
                    <input type="file" className="hidden" id="file-up" />
                    <label htmlFor="file-up" className="btn-premium cursor-pointer">Choose Files</label>
                    <button className="px-8 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors font-bold">Manage Existing</button>
                </div>
           </div>
       )}
    </div>
  );
};

export default Admin;
