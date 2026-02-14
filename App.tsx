
import React, { useState, useMemo, useEffect } from 'react';
import { LANDING_PAGES } from './constants';
import { WebsiteWithStats } from './types';
import WebsiteCard from './components/WebsiteCard';
import RankingSidebar from './components/RankingSidebar';
import PreviewModal from './components/PreviewModal';

const App: React.FC = () => {
  // Global Rankings from Server
  const [globalVotes, setGlobalVotes] = useState<Record<string, { sum: number; count: number }>>({});
  
  // User's specific choices (Still stored locally so they see their own selections)
  const [userRatings, setUserRatings] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('user-ratings-v2');
    return saved ? JSON.parse(saved) : {};
  });

  const [activePreview, setActivePreview] = useState<WebsiteWithStats | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSyncing, setIsSyncing] = useState(true);

  // 1. Initial Data Fetch (Server Mode)
  useEffect(() => {
    const fetchGlobalStats = async () => {
      try {
        const response = await fetch('votes.php');
        if (response.ok) {
          const data = await response.json();
          setGlobalVotes(data || {});
        }
      } catch (error) {
        console.error("Failed to fetch global rankings:", error);
      } finally {
        setIsSyncing(false);
      }
    };

    fetchGlobalStats();
  }, []);

  // Persist User choices locally
  useEffect(() => {
    localStorage.setItem('user-ratings-v2', JSON.stringify(userRatings));
  }, [userRatings]);

  // Merge Global Server Data with Website List
  const websitesWithStats: WebsiteWithStats[] = useMemo(() => {
    const filtered = LANDING_PAGES.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.map(site => {
      const stats = globalVotes[site.id] || { sum: 0, count: 0 };
      const avg = stats.count > 0 ? stats.sum / stats.count : 0;
      const currentRating = userRatings[site.id];
      return {
        ...site,
        stats: { ...stats, average: avg },
        userVoted: currentRating !== undefined,
        currentUserRating: currentRating
      };
    });
  }, [globalVotes, userRatings, searchTerm]);

  // Ranking Logic based on Server data
  const rankedWebsites = useMemo(() => {
    return [...websitesWithStats].sort((a, b) => {
      if (b.stats.average !== a.stats.average) return b.stats.average - a.stats.average;
      if (b.stats.count !== a.stats.count) return b.stats.count - a.stats.count;
      return a.name.localeCompare(b.name);
    });
  }, [websitesWithStats]);

  // 2. Post to Server (Server Mode)
  const handleVote = async (id: string, value: number) => {
    const oldValue = userRatings[id];
    
    // Optimistic UI Update for User selection
    setUserRatings(prev => ({ ...prev, [id]: value }));

    try {
      const response = await fetch('votes.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          id, 
          value,
          // Pass oldValue to PHP so it can subtract it from the global sum
          oldValue: oldValue !== undefined ? oldValue : null 
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.status === 'success') {
          // Sync specific item stats with what the server says
          setGlobalVotes(prev => ({
            ...prev,
            [id]: result.data
          }));
        }
      }
    } catch (error) {
      console.error("Failed to post vote to server:", error);
      // Optional: Revert UI if server fails
    }
  };

  const totalVotesCount = useMemo(() => 
    Object.values(globalVotes).reduce((acc, v) => acc + (v.count || 0), 0)
  , [globalVotes]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-[1500px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-100">L</div>
            <div>
              <h1 className="text-sm font-black text-slate-900 leading-none tracking-tighter uppercase">Landing_Studio</h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.2em]">33 LIVE Previews</p>
                {isSyncing ? (
                  <span className="w-1 h-1 bg-amber-400 rounded-full animate-pulse"></span>
                ) : (
                  <span className="w-1 h-1 bg-green-500 rounded-full"></span>
                )}
              </div>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full uppercase tracking-widest border border-indigo-100">
              {totalVotesCount} GLOBAL COMMUNITY VOTES
            </span>
            <div className="h-1 w-32 bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-indigo-500 transition-all duration-1000" style={{width: `${Math.min(100, (totalVotesCount / 1000) * 100)}%`}}></div>
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white border-b border-slate-100 py-16 px-6">
        <div className="max-w-[1500px] mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-4 tracking-tighter leading-tight">
            Curated Visual <br/><span className="text-indigo-600">Architectures.</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-base leading-relaxed font-medium">
            Explore 33 interactive digital environments. Your ratings are synced with the global database at <code className="bg-slate-50 px-1 rounded text-indigo-500">votes.php</code> in real-time.
          </p>
        </div>
      </section>

      <main className="max-w-[1500px] mx-auto px-6 py-12 w-full">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">The Gallery</h3>
              <div className="relative">
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search projects..." 
                  className="text-xs px-5 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all w-64 shadow-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {websitesWithStats.map(site => (
                <WebsiteCard 
                  key={site.id} 
                  website={site} 
                  onVote={handleVote} 
                  onClick={setActivePreview}
                />
              ))}
            </div>
          </div>

          <aside className="lg:w-80 shrink-0">
             <RankingSidebar rankedWebsites={rankedWebsites} onSelect={setActivePreview} />
          </aside>
        </div>
      </main>

      <footer className="py-12 border-t border-slate-200 text-center">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] mb-4">Live Synchronization Active</p>
        <button 
          onClick={() => { localStorage.clear(); window.location.reload(); }}
          className="text-[10px] font-bold text-slate-300 hover:text-red-500 uppercase tracking-widest transition-colors"
        >
          Reset My Local Selections
        </button>
      </footer>

      <PreviewModal 
        website={activePreview} 
        onClose={() => setActivePreview(null)} 
      />
    </div>
  );
};

export default App;
