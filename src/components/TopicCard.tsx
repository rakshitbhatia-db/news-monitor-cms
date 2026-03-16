'use client';

import { Topic } from '@/lib/types';
import { useApp } from '@/lib/store';
import { formatDistanceToNow } from 'date-fns';
import {
  CheckCircle2,
  Clock,
  Share2,
  UserPlus,
} from 'lucide-react';

// Consistent colors per source initial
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
  const initial = name.charAt(0).toUpperCase();
  return sourceColors[initial] || 'bg-gray-500';
}

export default function TopicCard({ topic, rank }: { topic: Topic; rank?: number }) {
  const { setSelectedTopic } = useApp();

  const initial = topic.title.charAt(0).toUpperCase();

  return (
    <div
      className="bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all cursor-pointer group px-4 py-3.5"
      onClick={() => setSelectedTopic(topic)}
    >
      <div className="flex items-center gap-4">
        {/* Thumbnail / Letter square */}
        <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-gray-100 relative">
          {topic.thumbnail ? (
            <img
              src={topic.thumbnail}
              alt=""
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center text-white text-xl font-bold ${getSourceColor(topic.title)}`}>
              {initial}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 text-[15px] leading-snug line-clamp-1 group-hover:text-orange-600 transition-colors">
            {topic.title}
          </h3>

          {/* Source circles + source count + tags */}
          <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
            {/* Source circles */}
            <div className="flex items-center -space-x-1.5">
              {topic.sources.slice(0, 4).map((src, i) => (
                <div
                  key={i}
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold border-2 border-white ${getSourceColor(src.name)}`}
                  title={src.name}
                >
                  {src.name.charAt(0).toUpperCase()}
                </div>
              ))}
              {topic.sources.length > 4 && (
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-medium bg-gray-200 text-gray-600 border-2 border-white">
                  +{topic.sources.length - 4}
                </div>
              )}
            </div>

            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="font-medium">{topic.sourceCount}</span> sources
            </span>

            <span className="w-px h-3.5 bg-gray-200" />

            {/* Tags */}
            <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
              Breaking
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
              {topic.category}
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-600 font-medium">
              Multi-source
            </span>

            <span className="w-px h-3.5 bg-gray-200" />

            {/* Covered status */}
            {topic.coveredByDB ? (
              <span className="text-xs text-green-600 font-medium flex items-center gap-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Covered by DB
              </span>
            ) : (
              <span className="text-xs text-orange-600 font-medium">
                Not Covered
              </span>
            )}
          </div>

          {/* Trend reason */}
          <div className="mt-1.5 text-xs text-orange-500">
            {topic.trendReason}
          </div>
        </div>

        {/* Right side: time + actions + avatar */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {formatDistanceToNow(new Date(topic.lastUpdated), { addSuffix: true })}
          </span>

          {/* Avatar */}
          <div className="w-7 h-7 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">
            {topic.assignedTo ? topic.assignedTo.charAt(0) : 'R'}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            <button className="text-xs text-orange-500 hover:text-orange-600 flex items-center gap-0.5 font-medium">
              <Share2 className="w-3 h-3" /> Share
            </button>
            {!topic.coveredByDB && (
              <button className="text-xs text-orange-500 hover:text-orange-600 flex items-center gap-0.5 font-medium">
                <UserPlus className="w-3 h-3" /> Assign
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
