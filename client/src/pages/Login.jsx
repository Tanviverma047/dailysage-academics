import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Github, Chrome, Shield } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('tanvi@college.edu');
  const [password, setPassword] = useState('••••••••');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      onLogin({ name: 'Tanvi', id: 'STU001', role: 'student' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-sage-950 flex">
      {/* Left side: Visuals (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-sage-gradient p-20 flex-col justify-between">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-pulse" />
        
        <div className="relative z-10">
          <h1 className="text-4xl font-bold font-serif tracking-[0.3em] text-white">DAILY SAGE</h1>
          <div className="w-12 h-1 bg-sage-500 mt-4 rounded-full" />
        </div>

        <div className="relative z-10">
            <h2 className="text-6xl font-black text-sage-50 leading-tight">Master your academic journey.</h2>
            <p className="text-sage-400 mt-6 text-xl max-w-lg font-medium leading-relaxed">
                A premium portal built for high-performance students. 
                Manage attendance, exams, and resources in one seamless interface.
            </p>
        </div>

        <div className="relative z-10 flex gap-12">
            <div>
                <p className="text-4xl font-bold text-white">12k+</p>
                <p className="text-sage-500 text-sm font-bold uppercase tracking-widest mt-1">Students</p>
            </div>
            <div>
                <p className="text-4xl font-bold text-white">450+</p>
                <p className="text-sage-500 text-sm font-bold uppercase tracking-widest mt-1">Courses</p>
            </div>
        </div>
      </div>

      {/* Right side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16">
        <div className="w-full max-w-md animate-slide-up">
           <div className="lg:hidden mb-12">
                <h1 className="text-2xl font-bold font-serif tracking-[0.2em] text-sage-100">DAILY SAGE</h1>
           </div>

           <div className="mb-10">
                <h2 className="text-3xl font-bold text-sage-100">Sign In</h2>
                <p className="text-sage-500 mt-2 font-medium">Use your university credentials to access the portal.</p>
           </div>

           <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold text-sage-400 uppercase tracking-widest ml-1">University Email</label>
                    <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-600 transition-colors group-focus-within:text-sage-400" size={20} />
                        <input 
                            type="email" 
                            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-sage-500 focus:bg-white/10 text-sage-100 placeholder-sage-700 outline-none transition-all"
                            placeholder="username@college.edu"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="flex justify-between items-center px-1">
                        <label className="text-xs font-bold text-sage-400 uppercase tracking-widest leading-none">Password</label>
                        <button type="button" className="text-xs font-bold text-sage-600 hover:text-sage-500 transition-colors uppercase tracking-widest outline-none">Forgot?</button>
                    </div>
                    <div className="relative group">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-600 transition-colors group-focus-within:text-sage-400" size={20} />
                        <input 
                            type="password" 
                            className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl focus:border-sage-500 focus:bg-white/10 text-sage-100 placeholder-sage-700 outline-none transition-all"
                            placeholder="Your secret code"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="flex items-center gap-2 px-1 py-2 cursor-pointer group">
                    <div className="w-5 h-5 rounded-md border-2 border-sage-800 group-hover:border-sage-500 transition-colors flex items-center justify-center">
                        <div className="w-2 h-2 rounded-sm bg-sage-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-sm font-medium text-sage-500 group-hover:text-sage-400 transition-colors">Keep me signed in for 30 days</span>
                </div>

                <button 
                    disabled={loading}
                    className="w-full btn-premium !py-4 text-white font-bold text-lg shadow-[0_20px_40px_-10px_rgba(82,120,82,0.4)] hover:shadow-[0_25px_50px_-10px_rgba(82,120,82,0.6)]"
                >
                    {loading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <>Log Into Dashboard <ArrowRight size={22} className="ml-2" /></>
                    )}
                </button>
           </form>

           <div className="mt-12 text-center">
                <div className="relative flex items-center justify-center mb-10">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                    <span className="relative px-6 py-2 bg-sage-950 text-[10px] text-sage-600 font-bold uppercase tracking-[0.3em]">Or continue with</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all font-bold text-sage-200">
                        <Chrome size={20} /> Google
                    </button>
                    <button className="flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all font-bold text-sage-200">
                        <Github size={20} /> GitHub
                    </button>
                </div>

                <p className="mt-12 text-sage-600 text-sm font-medium">
                    New student? <button className="text-sage-500 font-bold hover:underline underline-offset-4 ml-1">Create an account</button>
                </p>
           </div>

           <div className="mt-12 text-center text-[10px] text-sage-800 font-bold flex items-center justify-center gap-4">
                <span className="flex items-center gap-1"><Shield size={10} /> ENCRYPTED</span>
                <span>•</span>
                <span>ISO 27001</span>
                <span>•</span>
                <span>PRIVACY POLICY</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
