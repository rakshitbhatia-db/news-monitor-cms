import { useCallback } from 'react';
import { TimeFilter } from './types';

const timeFilterMs: Record<Exclude<TimeFilter, 'custom'>, number> = {
  '15m': 15 * 60 * 1000,
  '30m': 30 * 60 * 1000,
  '1h': 60 * 60 * 1000,
  '3h': 3 * 60 * 60 * 1000,
  '24h': 24 * 60 * 60 * 1000,
};

export function useTimeFilter() {
  return useCallback((timestamp: string, filter: TimeFilter): boolean => {
    if (filter === 'custom') return true; // no filtering for custom (show all)
    const ms = timeFilterMs[filter];
    const diff = Date.now() - new Date(timestamp).getTime();
    return diff <= ms;
  }, []);
}
