import React, { useState } from 'react';
import { 
  FileText, 
  CreditCard, 
  Wallet, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

const Exams = () => {
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [step, setStep] = useState(1); // 1: Select, 2: Payment, 3: Success

  const subjects = [
    { id: 1, name: "Advanced Mathematics", code: "MAT301", fee: 550, department: 'Applied Sciences' },
    { id: 2, name: "Data Structures", code: "CS201", fee: 550, department: 'Comp. Sci.' },
    { id: 3, name: "Operating Systems", code: "CS202", fee: 550, department: 'Comp. Sci.' },
    { id: 4, name: "Cloud Computing", code: "CS401", fee: 800, department: 'IT / Systems' },
    { id: 5, name: "Business Comm.", code: "HU101", fee: 350, department: 'Humanities' },
  ];

  const toggleSubject = (sub) => {
    if (selectedSubjects.find(s => s.id === sub.id)) {
      setSelectedSubjects(selectedSubjects.filter(s => s.id !== sub.id));
    } else {
      setSelectedSubjects([...selectedSubjects, sub]);
    }
  };

  const totalFee = selectedSubjects.reduce((acc, sub) => acc + sub.fee, 0);

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em]">
            <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${step >= 1 ? 'bg-sage-500 border-sage-500 text-white' : 'border-white/10 text-sage-600'}`}>1</span>
                <span className={step >= 1 ? 'text-sage-100' : 'text-sage-600'}>Selection</span>
            </div>
            <div className="h-px w-10 bg-white/5" />
            <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${step >= 2 ? 'bg-sage-500 border-sage-500 text-white' : 'border-white/10 text-sage-600'}`}>2</span>
                <span className={step >= 2 ? 'text-sage-100' : 'text-sage-600'}>Review</span>
            </div>
            <div className="h-px w-10 bg-white/5" />
            <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center border transition-all ${step >= 3 ? 'bg-sage-500 border-sage-500 text-white' : 'border-white/10 text-sage-600'}`}>3</span>
                <span className={step >= 3 ? 'text-sage-100' : 'text-sage-600'}>Confirmation</span>
            </div>
        </div>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-5xl font-black text-sage-100 tracking-tight leading-none">Examination Form</h2>
              <p className="text-sage-400 mt-4 text-lg">Select the courses you intend to challenge in the upcoming finals.</p>
            </div>

            <div className="grid gap-4">
              {subjects.map(sub => {
                const isSelected = selectedSubjects.find(s => s.id === sub.id);
                return (
                  <div 
                    key={sub.id} 
                    onClick={() => toggleSubject(sub)}
                    className={`
                      glass-card p-6 rounded-[2rem] cursor-pointer transition-all flex items-center justify-between border-transparent
                      ${isSelected ? 'bg-sage-600/10 border-sage-500/40 ring-1 ring-sage-500/20' : 'hover:border-white/10'}
                    `}
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isSelected ? 'bg-sage-500 text-white' : 'bg-white/5 text-sage-600'}`}>
                        <FileText size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-sage-100">{sub.name}</h4>
                        <p className="text-xs font-black text-sage-600 uppercase tracking-widest mt-1">{sub.code} • {sub.department}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-sage-100">₹{sub.fee}</p>
                      {isSelected && <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Added</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 translate-y-12">
            <div className="glass-card p-10 rounded-[2.5rem] sticky top-32 space-y-8">
               <h3 className="text-2xl font-black text-sage-100">Cart Summary</h3>
               <div className="space-y-4">
                   {selectedSubjects.map(s => (
                       <div key={s.id} className="flex justify-between items-center text-sm font-bold animate-slide-up">
                           <span className="text-sage-500">{s.name}</span>
                           <span className="text-sage-100">₹{s.fee}</span>
                       </div>
                   ))}
                   {selectedSubjects.length === 0 && <p className="text-sage-700 text-sm italic">No subjects selected yet.</p>}
               </div>
               <div className="h-px bg-white/5" />
               <div className="flex justify-between items-end">
                    <span className="text-xs font-black text-white uppercase tracking-widest">Total Payable</span>
                    <span className="text-4xl font-black text-white leading-none">₹{totalFee}</span>
               </div>
               <button 
                 disabled={selectedSubjects.length === 0}
                 onClick={() => setStep(2)}
                 className="btn-premium w-full !py-5 disabled:opacity-20 disabled:grayscale disabled:scale-100 shadow-[0_20px_40px_-10px_rgba(82,120,82,0.4)]"
               >
                 Review & Checkout <ArrowRight size={20} />
               </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-2xl mx-auto space-y-10 py-10">
           <div className="text-center">
            <h2 className="text-4xl font-black text-sage-100 tracking-tight leading-none">Review Application</h2>
            <p className="text-sage-400 mt-4 font-medium uppercase tracking-widest text-xs">A fee of ₹25 will be added for processing.</p>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem] space-y-8">
             <div className="space-y-6">
                <div className="flex items-center gap-4 p-5 rounded-2xl bg-sage-500/10 border border-sage-500/20">
                    <div className="w-12 h-12 bg-sage-500 rounded-xl flex items-center justify-center text-white">
                        <Wallet size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-sage-500 uppercase tracking-widest">Payment Method</p>
                        <p className="font-bold text-sage-100">University Wallet (₹4,200 available)</p>
                    </div>
                </div>

                <div className="space-y-4 px-2">
                    <div className="flex justify-between text-sm font-bold text-sage-500 uppercase tracking-widest">
                        <span>Application Fee</span>
                        <span>₹{totalFee}.00</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-sage-500 uppercase tracking-widest">
                        <span>Service Charge</span>
                        <span>₹25.00</span>
                    </div>
                    <div className="h-px bg-white/5 my-2" />
                    <div className="flex justify-between text-3xl font-black text-white tracking-tighter">
                        <span>Grand Total</span>
                        <span>₹{totalFee + 25}.00</span>
                    </div>
                </div>
             </div>

             <button 
                onClick={() => setStep(3)}
                className="btn-premium w-full !py-5 text-lg shadow-[0_20px_40px_-10px_rgba(82,120,82,0.6)]"
              >
                Confirm & Pay ₹{totalFee + 25}
              </button>

              <button onClick={() => setStep(1)} className="w-full text-sage-600 font-bold uppercase tracking-widest text-xs hover:text-sage-400 transition-colors">Go Back</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="text-center py-20 animate-fade-in space-y-10">
           <div className="relative inline-block">
                <div className="absolute inset-0 bg-emerald-500/30 blur-3xl rounded-full scale-150 animate-pulse" />
                <div className="w-32 h-32 bg-emerald-500 text-white rounded-full flex items-center justify-center relative z-10 shadow-[0_20px_60px_rgba(16,185,129,0.5)]">
                    <CheckCircle2 size={56} />
                </div>
           </div>
           
           <div className="space-y-4">
                <h2 className="text-6xl font-black text-sage-100 tracking-tighter">Submission Successful.</h2>
                <p className="text-sage-400 max-w-md mx-auto text-lg leading-relaxed">
                    Your examination credentials have been verified and registered. 
                    An official receipt has been sent to your university email.
                </p>
           </div>
           
           <div className="flex flex-col md:flex-row gap-6 justify-center pt-8">
                <button className="px-10 py-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all font-black text-xs uppercase tracking-widest border border-white/10">Download PDF Receipt</button>
                <button onClick={() => window.location.reload()} className="btn-premium px-12">Return to Dashboard</button>
           </div>

           <div className="pt-10 flex items-center justify-center gap-8 opacity-40 grayscale pointer-events-none">
                <CreditCard size={32} />
                <ShieldCheck size={32} />
                <Lock size={32} />
           </div>
        </div>
      )}
    </div>
  );
};

export default Exams;
