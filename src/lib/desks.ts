import { feedSources } from './feeds';

export type DeskId = 'all' | 'national' | 'international' | 'sports' | 'business' | 'entertainment' | 'technology';

export interface Desk {
  id: DeskId;
  label: string;
  color: string; // tailwind color for badge
}

// Agencies shared across all desks
const AGENCY_IDS = new Set(
  feedSources.filter(s => s.type === 'Agency').map(s => s.id)
);

// Google News feeds shared across all desks
const GOOGLE_NEWS_IDS = new Set(
  feedSources.filter(s => s.type === 'Google News').map(s => s.id)
);

export const desks: Desk[] = [
  { id: 'all', label: 'All Desks', color: 'bg-gray-500' },
  { id: 'national', label: 'National', color: 'bg-blue-500' },
  { id: 'international', label: 'International', color: 'bg-purple-500' },
  { id: 'sports', label: 'Sports', color: 'bg-green-500' },
  { id: 'business', label: 'Business', color: 'bg-amber-500' },
  { id: 'entertainment', label: 'Entertainment', color: 'bg-pink-500' },
  { id: 'technology', label: 'Technology', color: 'bg-cyan-500' },
];

// Map desk to categories
const deskCategories: Record<Exclude<DeskId, 'all'>, string[]> = {
  national: ['National'],
  international: ['International'],
  sports: ['Sports'],
  business: ['Business'],
  entertainment: ['Entertainment'],
  technology: ['Technology', 'Science'],
};

// South Asia source IDs (curated subset of international)
const SOUTH_ASIA_IDS = new Set([
  'dawn', 'geo-pakistan', 'dhaka-tribune', 'scmp', 'globaltimes',
  'bangkokpost', 'dailymirror-lk', 'irna', 'presstv',
]);

export function getDeskSourceIds(deskId: DeskId): Set<string> {
  if (deskId === 'all') {
    return new Set(feedSources.map(s => s.id));
  }
  const cats = deskCategories[deskId];
  const ids = new Set<string>();
  // Add agencies and google news to every desk
  for (const id of AGENCY_IDS) ids.add(id);
  for (const id of GOOGLE_NEWS_IDS) {
    const src = feedSources.find(s => s.id === id);
    if (src && cats.includes(src.category)) ids.add(id);
  }
  // Add matching category sources
  for (const src of feedSources) {
    if (cats.includes(src.category)) ids.add(src.id);
  }
  return ids;
}

// Source groups for the grouped filter dropdown
export interface SourceGroup {
  id: string;
  label: string;
  emoji: string;
  sourceIds: string[];
}

export function getSourceGroups(): SourceGroup[] {
  const agencies = feedSources.filter(s => s.type === 'Agency').map(s => s.id);
  const nationalEn = feedSources.filter(s => s.category === 'National' && s.language === 'en' && s.type !== 'Agency' && s.type !== 'Google News').map(s => s.id);
  const hindi = feedSources.filter(s => s.language === 'hi').map(s => s.id);
  const international = feedSources.filter(s => s.category === 'International' && s.type !== 'Agency' && s.type !== 'Google News' && !SOUTH_ASIA_IDS.has(s.id)).map(s => s.id);
  const southAsia = feedSources.filter(s => SOUTH_ASIA_IDS.has(s.id)).map(s => s.id);
  const sports = feedSources.filter(s => s.category === 'Sports' && s.type !== 'Google News').map(s => s.id);
  const business = feedSources.filter(s => s.category === 'Business' && s.type !== 'Google News').map(s => s.id);
  const techSci = feedSources.filter(s => ['Technology', 'Science'].includes(s.category) && s.type !== 'Google News').map(s => s.id);
  const entertainment = feedSources.filter(s => s.category === 'Entertainment' && s.type !== 'Google News').map(s => s.id);
  const googleNews = feedSources.filter(s => s.type === 'Google News').map(s => s.id);

  return [
    { id: 'agencies', label: 'Agencies', emoji: '📡', sourceIds: agencies },
    { id: 'national-en', label: 'National (English)', emoji: '🇮🇳', sourceIds: nationalEn },
    { id: 'hindi', label: 'Hindi News', emoji: '🗞️', sourceIds: hindi },
    { id: 'international', label: 'International', emoji: '🌍', sourceIds: international },
    { id: 'south-asia', label: 'South Asia & Neighbours', emoji: '🌏', sourceIds: southAsia },
    { id: 'business', label: 'Business & Finance', emoji: '💼', sourceIds: business },
    { id: 'sports', label: 'Sports', emoji: '⚽', sourceIds: sports },
    { id: 'entertainment', label: 'Entertainment', emoji: '🎬', sourceIds: entertainment },
    { id: 'tech', label: 'Technology & Science', emoji: '💻', sourceIds: techSci },
    { id: 'google-news', label: 'Google News', emoji: '📰', sourceIds: googleNews },
  ].filter(g => g.sourceIds.length > 0);
}
