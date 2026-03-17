'use client';
import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronRight } from 'lucide-react';
import { feedSources } from '@/lib/feeds';
import { getSourceGroups } from '@/lib/desks';

interface SourceFilterDropdownProps {
  deskSourceIds: Set<string>;
  selectedSources: string[];
  setSelectedSources: (s: string[]) => void;
  onClose: () => void;
}

export default function SourceFilterDropdown({
  deskSourceIds,
  selectedSources,
  setSelectedSources,
  onClose,
}: SourceFilterDropdownProps) {
  const [search, setSearch] = useState('');

  const sourceMap = useMemo(() => {
    const map = new Map<string, (typeof feedSources)[number]>();
    for (const s of feedSources) map.set(s.id, s);
    return map;
  }, []);

  const groups = useMemo(() => getSourceGroups(), []);

  // Filter groups to only those with sources in current desk, then apply search
  const visibleGroups = useMemo(() => {
    const q = search.toLowerCase();
    return groups
      .map((g) => {
        const deskFiltered = g.sourceIds.filter((id) => deskSourceIds.has(id));
        const searchFiltered = q
          ? deskFiltered.filter((id) => {
              const src = sourceMap.get(id);
              return src && src.name.toLowerCase().includes(q);
            })
          : deskFiltered;
        return { ...g, sourceIds: searchFiltered, totalInDesk: deskFiltered.length };
      })
      .filter((g) => g.sourceIds.length > 0);
  }, [groups, deskSourceIds, search, sourceMap]);

  // Track collapsed state per group; default expanded for <10 items, collapsed for >=10
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const g of groups) {
      const count = g.sourceIds.filter((id) => deskSourceIds.has(id)).length;
      init[g.id] = count >= 10;
    }
    return init;
  });

  const toggleCollapse = (groupId: string) => {
    setCollapsed((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const toggleSource = (id: string) => {
    setSelectedSources(
      selectedSources.includes(id)
        ? selectedSources.filter((s) => s !== id)
        : [...selectedSources, id]
    );
  };

  const selectAllInGroup = (sourceIds: string[]) => {
    const merged = new Set(selectedSources);
    for (const id of sourceIds) merged.add(id);
    setSelectedSources(Array.from(merged));
  };

  const deselectAllInGroup = (sourceIds: string[]) => {
    const toRemove = new Set(sourceIds);
    setSelectedSources(selectedSources.filter((s) => !toRemove.has(s)));
  };

  const allVisibleIds = visibleGroups.flatMap((g) => g.sourceIds);

  const isGroupAllSelected = (sourceIds: string[]) =>
    sourceIds.length > 0 && sourceIds.every((id) => selectedSources.includes(id));

  return (
    <div className="absolute right-0 top-full mt-1 w-96 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-96 flex flex-col overflow-hidden">
      {/* Search */}
      <div className="p-3 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search sources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:border-orange-300 focus:ring-1 focus:ring-orange-200 outline-none"
            autoFocus
          />
        </div>
      </div>

      {/* Groups */}
      <div className="flex-1 overflow-y-auto p-2">
        {visibleGroups.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No sources match your search</p>
        )}
        {visibleGroups.map((group) => {
          const isCollapsed = collapsed[group.id] ?? false;
          const allSelected = isGroupAllSelected(group.sourceIds);
          return (
            <div key={group.id} className="mb-1">
              {/* Group header */}
              <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50">
                <button
                  onClick={() => toggleCollapse(group.id)}
                  className="flex items-center gap-2 flex-1 min-w-0"
                >
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  )}
                  <span className="text-sm">{group.emoji}</span>
                  <span className="text-sm font-medium text-gray-800 truncate">{group.label}</span>
                  <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full shrink-0">
                    {group.sourceIds.length}
                  </span>
                </button>
                <button
                  onClick={() =>
                    allSelected
                      ? deselectAllInGroup(group.sourceIds)
                      : selectAllInGroup(group.sourceIds)
                  }
                  className="text-xs text-orange-600 hover:text-orange-700 whitespace-nowrap shrink-0"
                >
                  {allSelected ? 'Deselect' : 'Select all'}
                </button>
              </div>

              {/* Individual sources */}
              {!isCollapsed && (
                <div className="ml-5 mt-0.5 space-y-0.5">
                  {group.sourceIds.map((id) => {
                    const src = sourceMap.get(id);
                    if (!src) return null;
                    return (
                      <label
                        key={id}
                        className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-gray-50 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSources.includes(id)}
                          onChange={() => toggleSource(id)}
                          className="w-3.5 h-3.5 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                        />
                        <span className="text-sm text-gray-700 truncate flex-1">{src.name}</span>
                        <span className="text-[10px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full shrink-0">
                          {src.type}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-2 border-t border-gray-100 flex items-center justify-between gap-2">
        <button
          onClick={() => setSelectedSources([])}
          className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1"
        >
          Clear all
        </button>
        <button
          onClick={() => {
            const merged = new Set(selectedSources);
            for (const id of allVisibleIds) merged.add(id);
            setSelectedSources(Array.from(merged));
          }}
          className="text-xs text-orange-600 hover:text-orange-700 px-2 py-1"
        >
          Select all visible
        </button>
      </div>
    </div>
  );
}
