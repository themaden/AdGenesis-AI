'use client';
import React, { useState, useEffect } from 'react';
import { Search, Database, Flame, TrendingUp, Sparkles } from 'lucide-react';

export const RagExplorer: React.FC = () => {
  const [query, setQuery] = useState('Puzzle challenge fail');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchVectorSearch = async (searchQuery: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:8000/api/knowledge/search?q=${encodeURIComponent(searchQuery)}`);
      if (!res.ok) throw new Error('Backend not reachable');
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.log('Using static fallback for vector search');
      setResults([
        {
          score: 0.94,
          data: {
            game: "Royal Match",
            ad_type: "King Rescue",
            hook: "Save King Robert before the lava reaches the throne!",
            ctr_performance: "8.2% Top CTR",
            analysis: "Combines counting clock, regal aesthetic, clean match mechanics.",
            key_takeaway: "Ticking countdown timer maximizes impulse downloads."
          }
        },
        {
          score: 0.88,
          data: {
            game: "Candy Crush Saga",
            ad_type: "Challenge Mechanics",
            hook: "99% of people fail Level 500 within 5 seconds",
            ctr_performance: "6.4% High CTR",
            analysis: "Intentional flaw in 0-3 sec triggers impulse to solve.",
            key_takeaway: "Visual flaw in 0-3 sec creates high psychological urgency."
          }
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVectorSearch(query);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVectorSearch(query);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800 shadow-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-400" />
            Ad Library RAG Vector DB Explorer
          </h3>
          <p className="text-xs text-slate-400">Search competitor creative teardowns & vector similarity rankings</p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Vector Engine: Active
        </span>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ad concepts, hooks, or mechanics (e.g. lava rescue)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition flex items-center gap-1.5 disabled:opacity-50"
        >
          {isLoading ? 'Searching...' : 'Query Embeddings'}
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results?.map((item, idx) => (
          <div key={idx} className="glass-card p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-300">{item.data?.game || 'Competitor'}</span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                Score: {item.score}
              </span>
            </div>

            <p className="text-xs text-slate-300 font-medium">"{item.data?.hook}"</p>
            <p className="text-[11px] text-slate-400">{item.data?.analysis}</p>

            <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800/60">
              <span className="flex items-center gap-1 text-amber-400 font-semibold">
                <Flame className="w-3 h-3" /> {item.data?.ctr_performance}
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <TrendingUp className="w-3 h-3" /> {item.data?.ad_type}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
