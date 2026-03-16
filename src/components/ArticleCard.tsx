'use client';

import { Article } from '@/lib/types';
import { useApp } from '@/lib/store';
import { formatDistanceToNow } from 'date-fns';
import {
  ExternalLink,
  Copy,
  Languages,
  FileText,
  MessageSquare,
  X,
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

export default function ArticleCard({ article }: { article: Article }) {
  const { topics, setSelectedTopic } = useApp();
  const [showPreview, setShowPreview] = useState(false);
  const linkedTopic = topics.find((t) => t.id === article.topicId);

  return (
    <>
      <div className="border-b border-gray-100 py-3.5 hover:bg-gray-50/50 transition-colors group">
        <div className="flex gap-4">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Headline */}
            <h3
              className="font-semibold text-gray-900 text-[15px] leading-snug line-clamp-1 group-hover:text-orange-600 transition-colors cursor-pointer"
              onClick={() => setShowPreview(true)}
            >
              {article.headline}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-500 mt-1 line-clamp-1 leading-relaxed">
              {article.content || article.aiHeadline}
            </p>

            {/* Source row */}
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
              {/* Source circle + name */}
              <div className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-white text-[8px] font-bold ${getSourceColor(article.source.name)}`}>
                {article.source.name.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium text-gray-700">{article.source.name}</span>
              <span className="text-gray-400">{formatDistanceToNow(new Date(article.timestamp), { addSuffix: false })} ago</span>

              {/* Source type badge */}
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-500">
                {article.source.type}
              </span>

              {/* Linked topic */}
              {linkedTopic && (
                <>
                  <span className="text-gray-300">·</span>
                  <button
                    onClick={() => setSelectedTopic(linkedTopic)}
                    className="text-orange-500 hover:text-orange-600 truncate max-w-[200px] font-medium"
                  >
                    {linkedTopic.title}
                  </button>
                </>
              )}

              {/* Comment count placeholder */}
              <span className="flex items-center gap-0.5 text-gray-400 ml-1">
                <MessageSquare className="w-3 h-3" />
                {Math.floor(Math.random() * 5) + 1}
              </span>
            </div>
          </div>

          {/* Right: Thumbnail + View original */}
          <div className="flex flex-col items-end gap-1 shrink-0">
            {article.thumbnail && (
              <div className="w-24 h-16 rounded-lg overflow-hidden bg-gray-100 relative">
                <img
                  src={article.thumbnail}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                {/* Media count badge */}
                <div className="absolute bottom-1 right-1 bg-black/60 text-white text-[9px] px-1 rounded">
                  +{Math.floor(Math.random() * 3) + 1}
                </div>
              </div>
            )}
            <a
              href={article.sourceUrl}
              target="_blank"
              className="text-xs text-gray-400 hover:text-orange-500 flex items-center gap-0.5"
              onClick={(e) => e.stopPropagation()}
            >
              View original
            </a>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-8" onClick={() => setShowPreview(false)}>
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{article.headline}</h3>
                <p className="text-xs text-gray-400 mt-1">{article.source.name} · {formatDistanceToNow(new Date(article.timestamp), { addSuffix: true })}</p>
              </div>
              <button onClick={() => setShowPreview(false)} className="p-1 rounded hover:bg-gray-100">
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto max-h-[60vh]">
              {article.thumbnail && <img src={article.thumbnail} alt="" className="w-full h-48 object-cover rounded-lg mb-4" />}
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{article.content}</p>
            </div>
            <div className="p-4 border-t border-gray-100 flex gap-2">
              <button onClick={() => navigator.clipboard.writeText(article.content)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                <Copy className="w-3.5 h-3.5" /> Copy All
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50">
                <Languages className="w-3.5 h-3.5" /> Translate
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 ml-auto">
                <FileText className="w-3.5 h-3.5" /> Create DB Article
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
