import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  FileDown, 
  Eye, 
  BookOpen, 
  Calendar,
  Grid,
  List as ListIcon
} from 'lucide-react';

const Library = () => {
  const [search, setSearch] = useState('');
  const [filterYear, setFilterYear] = useState('All');
  const [view, setView] = useState('grid');

  const papers = [
    { id: 1, subject: "Advanced Mathematics", year: 2023, semester: 5, size: "1.2 MB", downloads: 450 },
    { id: 2, subject: "Data Structures", year: 2023, semester: 3, size: "0.8 MB", downloads: 1200 },
    { id: 3, subject: "Operating Systems", year: 2022, semester: 4, size: "1.5 MB", downloads: 320 },
    { id: 4, subject: "Cloud Computing", year: 2021, semester: 6, size: "2.1 MB", downloads: 150 },
    { id: 5, subject: "Microprocessors", year: 2023, semester: 4, size: "1.1 MB", downloads: 890 },
    { id: 6, subject: "Software Engineering", year: 2022, semester: 5, size: "0.9 MB", downloads: 640 },
  ];

  const filteredPapers = papers.filter(p => 
    (search === '' || p.subject.toLowerCase().includes(search.toLowerCase())) &&
    (filterYear === 'All' || p.year.toString() === filterYear)
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-3xl font-bold text-sage-100 font-serif">Previous Year Papers</h2>
          <p className="text-sage-400 mt-1">Access our digital archive of academic resources.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl">
            <button 
                onClick={() => setView('grid')}
                className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-sage-600 text-white shadow-lg' : 'text-sage-500'}`}
            >
                <Grid size={18} />
            </button>
            <button 
                onClick={() => setView('list')}
                className={`p-2 rounded-lg transition-all ${view === 'list' ? 'bg-sage-600 text-white shadow-lg' : 'text-sage-500'}`}
            >
                <ListIcon size={18} />
            </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="glass-card p-4 rounded-3xl flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-500" size={20} />
            <input 
                type="text" 
                placeholder="Search by subject name..." 
                className="w-full pl-12 pr-4 !py-3 bg-white/5 border-none focus:ring-1 focus:ring-sage-500 rounded-2xl text-sage-100"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <div className="flex gap-4">
            <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-sage-500" size={18} />
                <select 
                    className="pl-12 pr-8 !py-3 bg-white/5 border-none appearance-none rounded-2xl text-sage-200 font-medium focus:ring-1 focus:ring-sage-500 cursor-pointer"
                    value={filterYear}
                    onChange={(e) => setFilterYear(e.target.value)}
                >
                    <option value="All">All Years</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                </select>
            </div>
            <button className="px-6 !py-3 bg-white/5 rounded-2xl text-sage-300 font-medium flex items-center gap-2 hover:bg-white/10 transition-colors">
                <Filter size={18} /> Filters
            </button>
        </div>
      </div>

      {/* Results Grid */}
      <div className={view === 'grid' ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
        {filteredPapers.map((paper, i) => (
          <div 
            key={paper.id} 
            className={`
                glass-card transition-all group
                ${view === 'grid' ? 'p-6 rounded-3xl' : 'p-4 rounded-2xl flex items-center justify-between overflow-hidden'}
                animate-slide-up
            `}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl bg-sage-500/10 text-sage-400 group-hover:bg-sage-500 group-hover:text-white transition-all`}>
                    <BookOpen size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-sage-100 group-hover:text-sage-50 transition-colors uppercase tracking-tight">
                        {paper.subject}
                    </h4>
                    <p className="text-xs text-sage-500 mt-1">
                        Year: <span className="text-sage-300">{paper.year}</span> • Sem: <span className="text-sage-300">{paper.semester}</span>
                    </p>
                </div>
            </div>

            {view === 'grid' && (
                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="text-[10px] text-sage-600 font-bold uppercase tracking-widest">{paper.size} • {paper.downloads} DLs</span>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-xl bg-white/5 text-sage-400 hover:text-white transition-colors border border-transparent hover:border-white/10">
                            <Eye size={18} />
                        </button>
                        <button className="p-2 rounded-xl bg-sage-500 text-white hover:shadow-[0_0_15px_#52785266] transition-all">
                            <FileDown size={18} />
                        </button>
                    </div>
                </div>
            )}

            {view === 'list' && (
                <div className="flex items-center gap-4">
                    <span className="hidden md:block text-xs text-sage-600 font-bold uppercase">{paper.size}</span>
                     <div className="flex gap-2">
                        <button className="p-2 rounded-xl bg-white/5 text-sage-400 hover:text-white transition-colors border border-transparent hover:border-white/10">
                            <Eye size={18} />
                        </button>
                        <button className="p-2 rounded-xl bg-sage-500 text-white hover:shadow-[0_0_15px_#52785266] transition-all">
                            <FileDown size={18} />
                        </button>
                    </div>
                </div>
            )}
          </div>
        ))}
      </div>

      {filteredPapers.length === 0 && (
         <div className="text-center py-20 bg-white/5 rounded-3xl">
            <p className="text-sage-500 text-lg">No papers found matching your criteria.</p>
            <button onClick={() => {setSearch(''); setFilterYear('All');}} className="mt-4 text-sage-400 underline underline-offset-4">Reset Search</button>
         </div>
      )}
    </div>
  );
};

export default Library;
