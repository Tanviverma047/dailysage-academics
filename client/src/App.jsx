import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Timetable from './pages/Timetable';
import Exams from './pages/Exams';
import Library from './pages/Library';
import Login from './pages/Login';

function App() {
  const [user, setUser] = useState(null); // Mock user session
  const [activePage, setActivePage] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Immediate load for debugging
    setLoading(false);
    setUser({ name: 'Tanvi', id: 'STU001', role: 'student' });
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-sage-950 text-sage-100">
        <div className="w-16 h-16 border-4 border-sage-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <h1 className="text-2xl font-bold font-serif tracking-widest animate-pulse">DAILY SAGE</h1>
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'attendance': return <Attendance />;
      case 'timetable': return <Timetable />;
      case 'exams': return <Exams />;
      case 'library': return <Library />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-sage-950 text-sage-50 Selection:bg-sage-500/30">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-1 flex flex-col lg:ml-64 transition-all duration-300">
        <Navbar user={user} setActivePage={setActivePage} />
        
        <div className="flex-1 p-4 lg:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {renderPage()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
