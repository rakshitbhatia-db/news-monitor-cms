'use client';

import { useMemo, useState } from 'react';
import { useApp } from '@/lib/store';
import { useTimeFilter } from '@/lib/time-filter';
import { getDeskSourceIds } from '@/lib/desks';
import { MediaItem } from '@/lib/types';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ExternalLink,
  Play,
  ImageIcon,
  Video,
} from 'lucide-react';

export default function AllMediaView() {
  const { media, topics, searchQuery, selectedSources, timeFilter, selectedDesk, setSelectedTopic } = useApp();
  const filterByTime = useTimeFilter();
  const deskSourceIds = useMemo(() => getDeskSourceIds(selectedDesk), [selectedDesk]);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const filtered = media
    .filter((m) => {
      if (!deskSourceIds.has(m.source.id)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!m.caption.toLowerCase().includes(q)) return false;
      }
      if (selectedSources.length > 0) {
        if (!selectedSources.includes(m.source.id)) return false;
      }
      if (!filterByTime(m.timestamp, timeFilter)) return false;
      return true;
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  // Group by topic
  const groupedByTopic = useMemo(() => {
    const groups: { topicId: string; topicTitle: string; items: MediaItem[] }[] = [];
    const map = new Map<string, MediaItem[]>();

    for (const m of filtered) {
      if (!map.has(m.topicId)) map.set(m.topicId, []);
      map.get(m.topicId)!.push(m);
    }

    for (const [topicId, items] of map) {
      const topic = topics.find(t => t.id === topicId);
      groups.push({
        topicId,
        topicTitle: topic?.title || 'Uncategorized',
        items,
      });
    }

    // Sort by number of items descending
    groups.sort((a, b) => b.items.length - a.items.length);
    return groups;
  }, [filtered, topics]);

  // Flat list for gallery navigation
  const allFiltered = filtered;

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-700">{filtered.length}</span> media items across <span className="font-medium text-gray-700">{groupedByTopic.length}</span> topics
        </div>
        <div className="text-xs text-gray-400">All photos & videos</div>
      </div>

      {/* Topic-grouped rows */}
      <div className="space-y-6">
        {groupedByTopic.map((group) => (
          <div key={group.topicId}>
            {/* Topic header */}
            <div className="flex items-center gap-2 mb-3">
              <h3 className="font-semibold text-gray-900 text-[15px]">{group.topicTitle}</h3>
              <span className="text-sm text-gray-400">({group.items.length} items)</span>
            </div>

            {/* Horizontal scroll row */}
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
              {group.items.map((item) => {
                const flatIdx = allFiltered.findIndex(m => m.id === item.id);
                return (
                  <div
                    key={item.id}
                    className="shrink-0 w-44 cursor-pointer group/media"
                    onClick={() => setGalleryIndex(flatIdx >= 0 ? flatIdx : null)}
                  >
                    <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={item.thumbnail}
                        alt=""
                        className="w-full h-full object-cover group-hover/media:scale-105 transition-transform"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                      {/* Type badge */}
                      <div className={`absolute top-1.5 right-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded text-white ${
                        item.type === 'video' ? 'bg-red-500' : 'bg-gray-700'
                      }`}>
                        {item.type === 'video' ? 'VIDEO' : 'IMAGE'}
                      </div>
                      {/* Play icon for video */}
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 text-gray-800 ml-0.5" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {groupedByTopic.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No media matches your filters
          </div>
        )}
      </div>

      {/* Gallery Lightbox */}
      {galleryIndex !== null && allFiltered[galleryIndex] && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center" onClick={() => setGalleryIndex(null)}>
          <button onClick={() => setGalleryIndex(null)} className="absolute top-4 right-4 text-white/80 hover:text-white p-2">
            <X className="w-6 h-6" />
          </button>
          {galleryIndex > 0 && (
            <button onClick={(e) => { e.stopPropagation(); setGalleryIndex(galleryIndex - 1); }} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white">
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}
          {galleryIndex < allFiltered.length - 1 && (
            <button onClick={(e) => { e.stopPropagation(); setGalleryIndex(galleryIndex + 1); }} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white">
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={allFiltered[galleryIndex].url} alt="" className="max-w-full max-h-[65vh] object-contain rounded-lg" />
            <div className="mt-4 text-center">
              <p className="text-white text-sm">{allFiltered[galleryIndex].caption}</p>
              <p className="text-white/60 text-xs mt-1">{allFiltered[galleryIndex].source.name} · {allFiltered[galleryIndex].type}</p>
              <a href={allFiltered[galleryIndex].sourceUrl} target="_blank" className="inline-flex items-center gap-1 text-xs text-white/80 hover:text-white mt-2">
                <ExternalLink className="w-3 h-3" /> Open Source
              </a>
            </div>
          </div>
          <div className="absolute bottom-4 text-white/60 text-sm">{galleryIndex + 1} / {allFiltered.length}</div>
        </div>
      )}
    </div>
  );
}
