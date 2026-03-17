'use client';

import { useState, useMemo } from 'react';
import { feedSources, FeedSource } from '@/lib/feeds';
import { Search, ExternalLink, Globe, Radio, Newspaper, Rss } from 'lucide-react';

type FilterType = 'all' | 'Agency' | 'Website' | 'Google News' | 'ePaper' | 'Twitter';
type LangFilter = 'all' | 'en' | 'hi' | 'multi';

const typeFilters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'Agency', label: 'Agencies' },
  { value: 'Website', label: 'Websites' },
  { value: 'Google News', label: 'Google News' },
  { value: 'ePaper', label: 'ePaper' },
  { value: 'Twitter', label: 'Twitter' },
];

const langFilters: { value: LangFilter; label: string }[] = [
  { value: 'all', label: 'All Languages' },
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'Hindi' },
  { value: 'multi', label: 'Multi' },
];

const typeIcon = (type: string) => {
  switch (type) {
    case 'Agency': return <Radio className="w-3.5 h-3.5 text-blue-500" />;
    case 'Website': return <Globe className="w-3.5 h-3.5 text-green-500" />;
    case 'Google News': return <Newspaper className="w-3.5 h-3.5 text-orange-500" />;
    case 'ePaper': return <Newspaper className="w-3.5 h-3.5 text-purple-500" />;
    default: return <Rss className="w-3.5 h-3.5 text-gray-500" />;
  }
};

const typeBadgeColor = (type: string) => {
  switch (type) {
    case 'Agency': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Website': return 'bg-green-50 text-green-700 border-green-200';
    case 'Google News': return 'bg-orange-50 text-orange-700 border-orange-200';
    case 'ePaper': return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Twitter': return 'bg-sky-50 text-sky-700 border-sky-200';
    default: return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

const categoryBadgeColor = (cat: string) => {
  switch (cat) {
    case 'National': return 'bg-blue-50 text-blue-600';
    case 'International': return 'bg-purple-50 text-purple-600';
    case 'Sports': return 'bg-green-50 text-green-600';
    case 'Business': return 'bg-amber-50 text-amber-600';
    case 'Entertainment': return 'bg-pink-50 text-pink-600';
    case 'Technology': return 'bg-cyan-50 text-cyan-600';
    case 'Science': return 'bg-teal-50 text-teal-600';
    default: return 'bg-gray-50 text-gray-600';
  }
};

export default function SourceManagementView() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [langFilter, setLangFilter] = useState<LangFilter>('all');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return feedSources.filter((s) => {
      if (typeFilter !== 'all' && s.type !== typeFilter) return false;
      if (langFilter !== 'all' && s.language !== langFilter) return false;
      if (q && !s.name.toLowerCase().includes(q) && !s.category.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, typeFilter, langFilter]);

  // Stats
  const stats = useMemo(() => {
    const byType: Record<string, number> = {};
    const byLang: Record<string, number> = {};
    const byCat: Record<string, number> = {};
    for (const s of feedSources) {
      byType[s.type] = (byType[s.type] || 0) + 1;
      byLang[s.language] = (byLang[s.language] || 0) + 1;
      byCat[s.category] = (byCat[s.category] || 0) + 1;
    }
    return { byType, byLang, byCat };
  }, []);

  return (
    <div className="px-5 py-4 max-w-6xl">
      {/* Title */}
      <div className="mb-4">
        <h1 className="text-lg font-bold text-gray-900">Source Management</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          {feedSources.length} total sources configured · {filtered.length} shown
        </p>
      </div>

      {/* Stats bar */}
      <div className="flex gap-3 mb-4 flex-wrap">
        {Object.entries(stats.byType).map(([type, count]) => (
          <div
            key={type}
            onClick={() => setTypeFilter(typeFilter === type as FilterType ? 'all' : type as FilterType)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
              typeFilter === type ? 'ring-2 ring-orange-300 ' : ''
            }${typeBadgeColor(type)}`}
          >
            {typeIcon(type)}
            {type}: {count}
          </div>
        ))}
      </div>

      {/* Search + language filter */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 max-w-sm relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search sources by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:border-orange-300 focus:ring-1 focus:ring-orange-200 outline-none"
          />
        </div>
        <div className="flex gap-1">
          {langFilters.map((lf) => (
            <button
              key={lf.value}
              onClick={() => setLangFilter(lf.value)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${
                langFilter === lf.value
                  ? 'bg-orange-50 border-orange-200 text-orange-700 font-medium'
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {lf.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">#</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">Source</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">Type</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">Category</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">Language</th>
              <th className="text-left px-4 py-2.5 font-medium text-gray-500 text-xs uppercase tracking-wider">Feed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((src, idx) => (
              <tr key={src.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-2.5 text-gray-400 text-xs">{idx + 1}</td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    {typeIcon(src.type)}
                    <span className="font-medium text-gray-900">{src.name}</span>
                  </div>
                </td>
                <td className="px-4 py-2.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${typeBadgeColor(src.type)}`}>
                    {src.type}
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${categoryBadgeColor(src.category)}`}>
                    {src.category}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-gray-500 text-xs uppercase">{src.language}</td>
                <td className="px-4 py-2.5">
                  <a
                    href={src.siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 text-sm">
            No sources match your filters
          </div>
        )}
      </div>
    </div>
  );
}
