'use client';

import { useState, useEffect, useCallback } from 'react';
import { Topic, Article, MediaItem, Source } from './types';

interface FeedData {
  topics: Topic[];
  articles: Article[];
  media: MediaItem[];
  sources: Source[];
  fetchedAt: string;
  feedStats: { total: number; succeeded: number; failed: number; articles: number };
}

interface UseFeedsReturn {
  topics: Topic[];
  articles: Article[];
  media: MediaItem[];
  sources: Source[];
  loading: boolean;
  error: string | null;
  fetchedAt: Date | null;
  feedStats: FeedData['feedStats'] | null;
  refresh: () => void;
}

export function useFeeds(autoRefreshMs = 3 * 60 * 1000): UseFeedsReturn {
  const [data, setData] = useState<FeedData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (force = false) => {
    try {
      setLoading(true);
      setError(null);
      const url = force ? '/api/feeds?refresh=true' : '/api/feeds';
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError((err as Error).message);
      console.error('Feed fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh
  useEffect(() => {
    if (autoRefreshMs <= 0) return;
    const interval = setInterval(() => fetchData(), autoRefreshMs);
    return () => clearInterval(interval);
  }, [autoRefreshMs, fetchData]);

  const refresh = useCallback(() => fetchData(true), [fetchData]);

  return {
    topics: data?.topics || [],
    articles: data?.articles || [],
    media: data?.media || [],
    sources: data?.sources || [],
    loading,
    error,
    fetchedAt: data?.fetchedAt ? new Date(data.fetchedAt) : null,
    feedStats: data?.feedStats || null,
    refresh,
  };
}
