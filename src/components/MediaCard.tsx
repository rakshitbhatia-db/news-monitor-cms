'use client';

import { MediaItem } from '@/lib/types';
import { useApp } from '@/lib/store';
import { formatDistanceToNow } from 'date-fns';
import {
  Play,
  ExternalLink,
  Link2,
  ImageIcon,
  Video,
} from 'lucide-react';

export default function MediaCard({ item }: { item: MediaItem }) {
  const { topics, setSelectedTopic } = useApp();
  const linkedTopic = topics.find((t) => t.id === item.topicId);

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all group">
      {/* Media Preview */}
      <div className="relative aspect-video bg-gray-100">
        <img src={item.thumbnail} alt="" className="w-full h-full object-cover" />
        {item.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center">
              <Play className="w-4 h-4 text-gray-800 ml-0.5" />
            </div>
          </div>
        )}
        <div className="absolute top-2 left-2">
          <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${
            item.type === 'photo' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
          }`}>
            {item.type === 'photo' ? <ImageIcon className="w-3 h-3" /> : <Video className="w-3 h-3" />}
            {item.type === 'photo' ? 'Photo' : 'Video'}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-sm text-gray-700 line-clamp-2 leading-snug">{item.caption}</p>
        <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
          <span className="font-medium text-gray-700">{item.source.name}</span>
          <span className="text-gray-300">·</span>
          <span>{formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          {linkedTopic && (
            <button
              onClick={() => setSelectedTopic(linkedTopic)}
              className="text-xs text-red-600 hover:text-red-700 hover:underline truncate"
            >
              {linkedTopic.title}
            </button>
          )}
          <div className="flex gap-1 ml-auto">
            <a
              href={item.sourceUrl}
              target="_blank"
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"
              title="Open Source"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"
              title="Copy Link"
            >
              <Link2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
