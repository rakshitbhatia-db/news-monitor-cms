'use client';

import { useState, useMemo } from 'react';
import { useApp } from '@/lib/store';
import { useTimeFilter } from '@/lib/time-filter';
import { TimeFilter, ViewMode } from '@/lib/types';
import {
  Search,
  Filter,
  RefreshCw,
  Plus,
  X,
  ChevronDown,
  Clock,
  TrendingUp,
  List,
  Newspaper,
  Image,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const timeOptions: { value: TimeFilter; label: string }[] = [
  { value: '15m', label: '15 min' },
  { value: '30m', label: '30 min' },
  { value: '1h', label: '1 hour' },
  { value: '3h', label: '3 hours' },
  { value: '24h', label: '24 hours' },
  { value: 'custom', label: 'All' },
];

const tabList: { id: ViewMode; label: string; icon: React.ElementType }[] = [
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'all-topics', label: 'All Topics', icon: List },
  { id: 'all-news', label: 'All News', icon: Newspaper },
  { id: 'all-media', label: 'All Media', icon: Image },
];

export default function Header() {
  const {
    view, setView,
    searchQuery, setSearchQuery,
    timeFilter, setTimeFilter,
    selectedSources, setSelectedSources,
    lastRefresh, refresh,
    sources, loading,
    topics, articles, media,
    setSelectedTopic, selectedTopic,
  } = useApp();
  const [showSourceFilter, setShowSourceFilter] = useState(false);
  const [showTimeFilter, setShowTimeFilter] = useState(false);
  const [showAddSource, setShowAddSource] = useState(false);
  const [newSourceUrl, setNewSourceUrl] = useState('');

  const filterByTime = useTimeFilter();

  // Compute filtered counts that respect time filter, search, and source filters
  const filteredCounts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = (text: string) => !searchQuery || text.toLowerCase().includes(q);

    const filteredTopics = topics.filter((t) => {
      if (!filterByTime(t.lastUpdated, timeFilter)) return false;
      if (searchQuery && !matchesSearch(t.title) && !matchesSearch(t.summary)) return false;
      if (selectedSources.length > 0 && !t.sources.some((s) => selectedSources.includes(s.id))) return false;
      return true;
    });

    const filteredArticles = articles.filter((a) => {
      if (!filterByTime(a.timestamp, timeFilter)) return false;
      if (searchQuery && !matchesSearch(a.headline) && !matchesSearch(a.content)) return false;
      if (selectedSources.length > 0 && !selectedSources.includes(a.source.id)) return false;
      return true;
    });

    const filteredMedia = media.filter((m) => {
      if (!filterByTime(m.timestamp, timeFilter)) return false;
      if (searchQuery && !matchesSearch(m.caption)) return false;
      if (selectedSources.length > 0 && !selectedSources.includes(m.source.id)) return false;
      return true;
    });

    return {
      'trending': filteredTopics.filter(t => t.sourceCount >= 2).length,
      'all-topics': filteredTopics.length,
      'all-news': filteredArticles.length,
      'all-media': filteredMedia.length,
    } as Record<ViewMode, number>;
  }, [topics, articles, media, timeFilter, searchQuery, selectedSources, filterByTime]);

  const activeTimeLabel = timeOptions.find(o => o.value === timeFilter)?.label || '24 hours';

  const toggleSource = (id: string) => {
    setSelectedSources(
      selectedSources.includes(id)
        ? selectedSources.filter((s) => s !== id)
        : [...selectedSources, id]
    );
  };

  return (
    <header className="bg-white border-b border-gray-200">
      {/* Tab bar */}
      <div className="flex items-center px-5 border-b border-gray-100">
        {tabList.map((tab) => {
          const Icon = tab.icon;
          const active = !selectedTopic && view === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setView(tab.id); setSelectedTopic(null); }}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 -mb-px transition-colors ${
                active
                  ? 'border-orange-500 text-orange-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              <span className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full min-w-[20px] text-center ${
                active ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'
              }`}>
                {filteredCounts[tab.id]}
              </span>
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-2">
          {timeFilter !== '24h' && timeFilter !== 'custom' && (
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
              Last {activeTimeLabel}
            </span>
          )}
          <Clock className="w-5 h-5 text-gray-300" />
        </div>
      </div>

      {/* Filters row */}
      <div className="flex items-center gap-3 px-5 py-2.5">
        {/* Search */}
        <div className="flex-1 max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search topics, keywords, articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:border-orange-300 focus:ring-1 focus:ring-orange-200 outline-none"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Time Filter */}
        <div className="relative">
          <button
            onClick={() => setShowTimeFilter(!showTimeFilter)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm border rounded-lg ${
              timeFilter !== '24h' && timeFilter !== 'custom'
                ? 'border-orange-200 bg-orange-50 text-orange-700'
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            {timeFilter === 'custom' ? 'All Time' : `Last ${activeTimeLabel}`}
            <ChevronDown className="w-3 h-3" />
          </button>
          {showTimeFilter && (
            <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-gray-200 rounded-lg shadow-xl z-50 py-1">
              {timeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => { setTimeFilter(opt.value); setShowTimeFilter(false); }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                    timeFilter === opt.value ? 'text-orange-600 font-medium bg-orange-50' : 'text-gray-700'
                  }`}
                >
                  {opt.value === 'custom' ? 'All Time' : `Last ${opt.label}`}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Source Filter */}
        <div className="relative">
          <button
            onClick={() => setShowSourceFilter(!showSourceFilter)}
            className={`flex items-center gap-1.5 px-3 py-2 text-sm border rounded-lg ${
              selectedSources.length > 0
                ? 'border-orange-200 bg-orange-50 text-orange-700'
                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Filter className="w-4 h-4" />
            Sources
            {selectedSources.length > 0 && (
              <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {selectedSources.length}
              </span>
            )}
          </button>
          {showSourceFilter && (
            <div className="absolute right-0 top-full mt-1 w-72 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-96 overflow-hidden">
              <div className="p-3 border-b border-gray-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-900">Filter Sources</span>
                <button onClick={() => setSelectedSources([])} className="text-xs text-orange-600 hover:text-orange-700">Clear all</button>
              </div>
              <div className="max-h-64 overflow-y-auto p-2">
                {sources.map((src) => (
                  <label key={src.id} className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="checkbox" checked={selectedSources.includes(src.id)} onChange={() => toggleSource(src.id)} className="w-3.5 h-3.5 rounded border-gray-300 text-orange-600 focus:ring-orange-500" />
                    <span className="text-sm text-gray-700">{src.name}</span>
                    <span className="text-xs text-gray-400 ml-auto">{src.type}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add Source */}
        <button onClick={() => setShowAddSource(true)} className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
          <Plus className="w-4 h-4" /> Add Source
        </button>

        {/* Updated time + Refresh */}
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Updated {formatDistanceToNow(lastRefresh, { addSuffix: false })} ago
          </span>
          <span className="text-xs text-gray-300">•</span>
          <span className="text-xs text-gray-400">Auto-refresh: 5 min</span>
          <button
            onClick={refresh}
            disabled={loading}
            className="flex items-center gap-1.5 px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 font-medium"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Add Source Modal */}
      {showAddSource && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowAddSource(false)}>
          <div className="bg-white rounded-xl shadow-xl w-96 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Source</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 block mb-1">Source URL</label>
                <input type="url" placeholder="https://example.com" value={newSourceUrl} onChange={(e) => setNewSourceUrl(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-orange-300 focus:ring-1 focus:ring-orange-200 outline-none" />
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Source Type (auto-detected)</label>
                <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-orange-300 outline-none">
                  <option>Website</option><option>Twitter</option><option>Agency</option><option>Instagram</option><option>ePaper</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setShowAddSource(false)} className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={() => { setShowAddSource(false); setNewSourceUrl(''); }} className="flex-1 px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600">Add Source</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
