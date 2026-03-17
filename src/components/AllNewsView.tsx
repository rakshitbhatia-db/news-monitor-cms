'use client';

import { useMemo } from 'react';
import { useApp } from '@/lib/store';
import { useTimeFilter } from '@/lib/time-filter';
import { getDeskSourceIds } from '@/lib/desks';
import ArticleCard from './ArticleCard';

export default function AllNewsView() {
  const { articles, topics, searchQuery, selectedSources, timeFilter, selectedDesk } = useApp();
  const filterByTime = useTimeFilter();
  const deskSourceIds = useMemo(() => getDeskSourceIds(selectedDesk), [selectedDesk]);

  const filtered = articles
    .filter((a) => {
      if (!deskSourceIds.has(a.source.id)) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (
          !a.headline.toLowerCase().includes(q) &&
          !a.aiHeadline.toLowerCase().includes(q) &&
          !a.content.toLowerCase().includes(q)
        )
          return false;
      }
      if (selectedSources.length > 0) {
        if (!selectedSources.includes(a.source.id)) return false;
      }
      if (!filterByTime(a.timestamp, timeFilter)) return false;
      return true;
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <div className="px-5 py-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm text-gray-500">
          Showing <span className="font-medium text-gray-700">{filtered.length}</span> news articles across <span className="font-medium text-gray-700">{topics.length}</span> topics
        </div>
        <div className="text-xs text-gray-400">All source articles</div>
      </div>
      <div>
        {filtered.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No articles match your filters
          </div>
        )}
      </div>
    </div>
  );
}
