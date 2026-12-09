import React, { useState } from 'react';
import { Search, Sparkles, FileText, Database } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { useApp } from '../context/AppContext';

export const AISearchPage: React.FC = () => {
  const { openViewDocumentModal, records } = useApp();
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const sampleSuggestions = [
    "Find all documents related to the 2025 road construction project.",
    "Show council decisions about infrastructure spending.",
    "Find contracts involving the Public Works Department."
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setHasSearched(true);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setHasSearched(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Semantic Document Discovery</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">AI Records Search</h2>
        <p className="text-sm text-slate-500">
          Search across public records using natural language.
        </p>
      </div>

      {/* Large AI Search Box Card */}
      <Card className="shadow-lg border-slate-300">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-indigo-600">
              <Search className="w-6 h-6" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask a question about your public records..."
              className="w-full text-base pl-13 pr-32 py-4 rounded-xl border border-slate-300 bg-slate-50/50 hover:bg-white focus:bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-600 transition-all font-medium shadow-inner"
            />
            <div className="absolute right-2.5 top-2.5">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="bg-indigo-700 hover:bg-indigo-800 text-white font-semibold shadow-md"
                icon={<Sparkles className="w-4 h-4" />}
              >
                AI Search
              </Button>
            </div>
          </div>

          {/* Example Suggestions */}
          <div className="pt-2">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Try asking questions like:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {sampleSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-left p-3 rounded-lg border border-slate-200 bg-white hover:bg-indigo-50/60 hover:border-indigo-300 text-xs font-medium text-slate-700 hover:text-indigo-900 transition-all flex items-start gap-2 shadow-2xs group"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span>"{suggestion}"</span>
                </button>
              ))}
            </div>
          </div>
        </form>
      </Card>

      {/* Simulated Search Results or Placeholder State */}
      {hasSearched ? (
        <div className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
            <span>Found 3 relevant document citations for: <strong className="text-slate-800">"{query}"</strong></span>
            <span className="text-indigo-600 font-semibold flex items-center gap-1">
              <Database className="w-3.5 h-3.5" /> Simulated Vector Search (Phase 1 Demo)
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card space-y-2 hover:border-indigo-300 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-bold text-slate-900">Road_Construction_2025.pdf</h4>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    98.4% Match Score
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => openViewDocumentModal(records[0])}>
                  View Citation
                </Button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6 border-l-2 border-indigo-500 italic">
                "...Section 4.2 details contractor bidding for the 2025 Main Street repaving project executed by Apex Civil Contractors for $1.42M..."
              </p>
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card space-y-2 hover:border-indigo-300 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-bold text-slate-900">Infrastructure_Project_Report.pdf</h4>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    94.1% Match Score
                  </span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => openViewDocumentModal(records[4])}>
                  View Citation
                </Button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pl-6 border-l-2 border-indigo-500 italic">
                "...Environmental impact assessments and municipal engineering specifications for road resurfacing and stormwater management..."
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Feature Phase Notice Card */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl text-white border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping" />
            <h4 className="text-base font-bold text-white tracking-wide">AI Search Engine</h4>
          </div>
          <p className="text-xs text-slate-300 max-w-xl">
            Semantic document search will be connected in the next development phase (pgvector RAG pipeline & embedding index).
          </p>
        </div>

        <div className="shrink-0 bg-white/10 backdrop-blur-xs px-4 py-2.5 rounded-xl border border-white/20 text-xs font-mono text-indigo-200 text-center">
          Phase 2 Integration • Vector RAG Ready
        </div>
      </div>
    </div>
  );
};
