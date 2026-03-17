'use client';

import { useMemo } from 'react';
import { useApp } from '@/lib/store';
import { useTimeFilter } from '@/lib/time-filter';
import { getDeskSourceIds } from '@/lib/desks';
import TopicCard from './TopicCard';

export default function AllTopicsView() {
  const { topics, searchQuery, selectedSources, timeFilter, selectedDesk } = useApp();
  const filterByTime = useTimeFilter();
  const deskSourceIds = useMemo(() => getDeskSourceIds(selectedDesk), [selectedDesk]);

  const filtered = topics.filter((t) => {
    if (!t.sources.some(s => deskSourceIds.has(s.id))) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!t.title.toLowerCase().includes(q) && !t.summary.toLowerCase().includes(q)) return false;
    }
    if (selectedSources.length > 0) {
      if (!t.sources.some((s) => selectedSources.includes(s.id))) return false;
    }
    if (!filterByTime(t.lastUpdated, timeFilter)) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
  });

  return (
    <div className="px-5 py-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-700">{sorted.length}</span> of <span className="font-medium text-gray-700">{topics.length}</span> topics
        </div>
        <div className="text-xs text-gray-400">Sorted by most recent</div>
      </div>
      <div className="space-y-2">
        {sorted.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
        {sorted.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No topics match your filters
          </div>
        )}
      </div>
    </div>
  );
}
