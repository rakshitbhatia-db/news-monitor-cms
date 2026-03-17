'use client';

import { createContext, useContext } from 'react';
import { ViewMode, TimeFilter, Topic, Article, MediaItem, Source } from './types';
import { DeskId } from './desks';

export interface AppState {
  // Navigation
  view: ViewMode;
  setView: (v: ViewMode) => void;
  selectedTopic: Topic | null;
  setSelectedTopic: (t: Topic | null) => void;
  selectedDesk: DeskId;
  setSelectedDesk: (d: DeskId) => void;

  // Filters
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  timeFilter: TimeFilter;
  setTimeFilter: (t: TimeFilter) => void;
  selectedSources: string[];
  setSelectedSources: (s: string[]) => void;

  // Live data
  topics: Topic[];
  articles: Article[];
  media: MediaItem[];
  sources: Source[];
  loading: boolean;
  error: string | null;
  feedStats: { total: number; succeeded: number; failed: number; articles: number } | null;

  // Refresh
  lastRefresh: Date;
  refresh: () => void;
}

export const AppContext = createContext<AppState>({} as AppState);
export const useApp = () => useContext(AppContext);
