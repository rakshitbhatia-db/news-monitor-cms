'use client';

import { useApp } from '@/lib/store';
import { formatDistanceToNow } from 'date-fns';
import ArticleCard from './ArticleCard';
import {
  ArrowLeft,
  Share2,
  UserPlus,
  CheckCircle2,
  Users,
  Clock,
  Search,
  X,
  Play,
  ImageIcon,
  Grid3X3,
  ExternalLink,
} from 'lucide-react';
import { useState } from 'react';

const sourceColors: Record<string, string> = {
  A: 'bg-green-500', B: 'bg-blue-500', C: 'bg-purple-500', D: 'bg-pink-500',
  E: 'bg-emerald-500', F: 'bg-cyan-500', G: 'bg-amber-500', H: 'bg-red-500',
  I: 'bg-indigo-500', J: 'bg-orange-500', K: 'bg-teal-500', L: 'bg-lime-600',
  M: 'bg-violet-500', N: 'bg-red-600', O: 'bg-sky-500', P: 'bg-purple-600',
  Q: 'bg-rose-500', R: 'bg-blue-600', S: 'bg-emerald-600', T: 'bg-orange-600',
  U: 'bg-indigo-600', V: 'bg-pink-600', W: 'bg-amber-600', X: 'bg-cyan-600',
  Y: 'bg-lime-500', Z: 'bg-violet-600',
};

function getSourceColor(name: string) {
  return sourceColors[name.charAt(0).toUpperCase()] || 'bg-gray-500';
}

const filterTabs = ['All', 'Websites', 'X Posts', 'Agencies', 'Official'];

export default function TopicDetail() {
  const { selectedTopic, setSelectedTopic, articles: allArticles, media: allMedia } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAssign, setShowAssign] = useState(false);

  if (!selectedTopic) return null;

  const topicArticles = allArticles.filter((a) => a.topicId === selectedTopic.id);
  const topicMedia = allMedia.filter((m) => m.topicId === selectedTopic.id);
  const photoCount = topicMedia.filter(m => m.type === 'photo').length;
  const videoCount = topicMedia.filter(m => m.type === 'video').length;

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-200 px-5 py-4">
        {/* Back link */}
        <button
          onClick={() => setSelectedTopic(null)}
          className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to News Monitor
        </button>

        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h2 className="font-bold text-xl text-gray-900 leading-snug">{selectedTopic.title}</h2>

            {/* Trend reason + meta */}
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span className="text-sm text-orange-500 font-medium">{selectedTopic.trendReason}</span>
              <span className="text-sm text-gray-400 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> {selectedTopic.sourceCount} sources
              </span>
              <span className="text-sm text-gray-400 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {formatDistanceToNow(new Date(selectedTopic.lastUpdated), { addSuffix: true })}
              </span>
              {selectedTopic.coveredByDB && (
                <span className="text-sm text-green-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Covered by DB
                </span>
              )}
            </div>
          </div>

          {/* Right: viewer avatars + actions */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Viewer avatars */}
            <div className="flex items-center -space-x-2">
              {['PS', 'AM'].map((initials, i) => (
                <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-white ${i === 0 ? 'bg-orange-500' : 'bg-green-500'}`}>
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-xs text-gray-500">2 viewing</span>

            <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 font-medium">
              <Share2 className="w-3.5 h-3.5" /> Share
            </button>
            <button
              onClick={() => setShowAssign(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 font-medium"
            >
              <UserPlus className="w-3.5 h-3.5" /> Assign
            </button>
          </div>
        </div>
      </div>

      {/* Content area: two columns */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Search + filters + articles */}
        <div className="flex-1 overflow-y-auto border-r border-gray-100">
          {/* Search + filter tabs */}
          <div className="px-5 pt-4 pb-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search within topic..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:border-orange-300 outline-none"
                />
              </div>
              {/* Filter pills */}
              <div className="flex items-center gap-1">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                      activeFilter === tab
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Source chips */}
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <div className="relative flex-1 max-w-[140px]">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
                <input type="text" placeholder="Search sources..." className="w-full pl-6 pr-2 py-1 text-xs border border-gray-200 rounded-lg outline-none" />
              </div>
              {selectedTopic.sources.slice(0, 7).map((src, i) => (
                <div key={i} className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-50 border border-gray-200 text-xs">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold ${getSourceColor(src.name)}`}>
                    {src.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-gray-700">{src.name}</span>
                </div>
              ))}
              {selectedTopic.sources.length > 7 && (
                <span className="text-xs text-gray-400">+{selectedTopic.sources.length - 7} more</span>
              )}
            </div>
          </div>

          {/* Articles list */}
          <div className="px-5 pb-5">
            {topicArticles.length > 0 ? (
              topicArticles.map((a) => <ArticleCard key={a.id} article={a} />)
            ) : (
              <div className="text-center py-12 text-gray-400 text-sm">No articles found for this topic</div>
            )}
          </div>
        </div>

        {/* Right sidebar: Media + DB Coverage */}
        <div className="w-72 shrink-0 overflow-y-auto bg-gray-50 p-4">
          {/* Media section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <ImageIcon className="w-4 h-4 text-gray-500" />
                <span className="font-semibold text-sm text-gray-900">Media ({topicMedia.length})</span>
              </div>
              <button className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600 font-medium">
                <Grid3X3 className="w-3 h-3" /> View all
              </button>
            </div>

            {/* Media grid */}
            <div className="grid grid-cols-3 gap-1.5">
              {topicMedia.slice(0, 6).map((m, i) => (
                <div key={m.id} className="relative aspect-square rounded-lg overflow-hidden bg-gray-200 cursor-pointer group">
                  <img
                    src={m.thumbnail}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  {m.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 bg-white/80 rounded-full flex items-center justify-center">
                        <Play className="w-3 h-3 text-gray-800 ml-0.5" />
                      </div>
                    </div>
                  )}
                  {/* Show "+N" on last visible item if more exist */}
                  {i === 5 && topicMedia.length > 6 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-bold">
                      +{topicMedia.length - 6}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {topicMedia.length > 0 && (
              <div className="mt-2 text-xs text-gray-500">
                {photoCount} images · {videoCount} videos
              </div>
            )}

            {topicMedia.length === 0 && (
              <div className="text-xs text-gray-400 text-center py-4">No media available</div>
            )}
          </div>

          {/* DB Coverage section */}
          <div>
            <h4 className="font-semibold text-sm text-gray-900 mb-3">DB Coverage</h4>
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              {selectedTopic.coveredByDB ? (
                <>
                  <div className="flex items-center gap-1.5 text-green-600 text-sm font-medium mb-2">
                    <CheckCircle2 className="w-4 h-4" /> Covered by DB
                  </div>
                  <button className="flex items-center gap-1 text-xs text-orange-500 hover:text-orange-600">
                    <ExternalLink className="w-3 h-3" /> View DB articles
                  </button>
                </>
              ) : (
                <div className="text-sm text-orange-600 font-medium">Not covered yet</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Assign Modal */}
      {showAssign && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowAssign(false)}>
          <div className="bg-white rounded-xl shadow-xl w-80 p-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Assign Topic</h3>
              <button onClick={() => setShowAssign(false)}>
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              {['Priya S.', 'Amit K.', 'Rahul M.', 'Suresh P.', 'Neha G.', 'Vikram R.', 'Deepa T.', 'Arjun L.'].map((name) => (
                <button
                  key={name}
                  onClick={() => setShowAssign(false)}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  <div className="w-7 h-7 bg-orange-100 text-orange-700 rounded-full flex items-center justify-center text-xs font-medium">
                    {name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
