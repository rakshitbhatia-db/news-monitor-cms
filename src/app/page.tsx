'use client';

import { useState } from 'react';
import { AppContext } from '@/lib/store';
import { ViewMode, TimeFilter, Topic } from '@/lib/types';
import { DeskId } from '@/lib/desks';
import { useFeeds } from '@/lib/use-feeds';
import Sidebar from '@/components/shared/Sidebar';
import Header from '@/components/shared/Header';
import AllTopicsView from '@/components/AllTopicsView';
import TrendingView from '@/components/TrendingView';
import AllNewsView from '@/components/AllNewsView';
import AllMediaView from '@/components/AllMediaView';
import TopicDetail from '@/components/TopicDetail';
import SourceManagementView from '@/components/SourceManagementView';

export default function Home() {
  const [view, setView] = useState<ViewMode>('trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('24h');
  const [selectedSources, setSelectedSources] = useState<string[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedDesk, setSelectedDesk] = useState<DeskId>('all');

  const {
    topics, articles, media, sources,
    loading, error, feedStats,
    refresh: feedRefresh,
    fetchedAt,
  } = useFeeds(5 * 60 * 1000);

  const lastRefresh = fetchedAt || new Date();

  const renderView = () => {
    if (selectedTopic) return <TopicDetail />;
    switch (view) {
      case 'all-topics': return <AllTopicsView />;
      case 'trending': return <TrendingView />;
      case 'all-news': return <AllNewsView />;
      case 'all-media': return <AllMediaView />;
      case 'source-management': return <SourceManagementView />;
    }
  };

  return (
    <AppContext.Provider
      value={{
        view, setView,
        selectedDesk, setSelectedDesk,
        searchQuery, setSearchQuery,
        timeFilter, setTimeFilter,
        selectedSources, setSelectedSources,
        selectedTopic, setSelectedTopic,
        topics, articles, media, sources,
        loading, error, feedStats,
        lastRefresh, refresh: feedRefresh,
      }}
    >
      <div className="h-screen flex bg-white">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto bg-white">
            {loading && topics.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <div className="w-8 h-8 border-3 border-orange-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-gray-500">Fetching live news from {feedStats?.total || 119} sources...</p>
              </div>
            ) : error && topics.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3">
                <p className="text-sm text-red-500">Failed to load feeds: {error}</p>
                <button onClick={feedRefresh} className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                  Retry
                </button>
              </div>
            ) : (
              renderView()
            )}
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
}
