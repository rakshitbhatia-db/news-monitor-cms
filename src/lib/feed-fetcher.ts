import RSSParser from 'rss-parser';
import * as cheerio from 'cheerio';
import { feedSources, FeedSource, getParentSource } from './feeds';
import { Article, Topic, MediaItem, Category, Source, SourceType } from './types';

const parser = new RSSParser({
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; NewsMonitor/1.0)',
    'Accept': 'application/rss+xml, application/xml, text/xml, */*',
  },
  customFields: {
    item: [
      ['media:content', 'mediaContent', { keepArray: true }],
      ['media:thumbnail', 'mediaThumbnail'],
      ['enclosure', 'enclosure'],
      ['content:encoded', 'contentEncoded'],
    ],
  },
});

interface RawArticle {
  id: string;
  headline: string;
  content: string;
  thumbnail: string;
  sourceId: string;
  sourceName: string;
  sourceType: SourceType;
  sourceUrl: string;
  siteUrl: string;
  timestamp: string;
  category: Category;
  link: string;
}

// Extract image URL from various RSS feed formats
function extractImage(item: Record<string, unknown>): string {
  // Check media:content
  const mediaContent = item.mediaContent as Array<Record<string, unknown>> | undefined;
  if (mediaContent && Array.isArray(mediaContent)) {
    for (const mc of mediaContent) {
      const attrs = (mc as Record<string, unknown>)?.['$'] as Record<string, string> | undefined;
      if (attrs?.url) return attrs.url;
    }
  }

  // Check media:thumbnail
  const mediaThumbnail = item.mediaThumbnail as Record<string, unknown> | undefined;
  if (mediaThumbnail) {
    const attrs = (mediaThumbnail as Record<string, unknown>)?.['$'] as Record<string, string> | undefined;
    if (attrs?.url) return attrs.url;
  }

  // Check enclosure
  const enclosure = item.enclosure as Record<string, string> | undefined;
  if (enclosure?.url && enclosure?.type?.startsWith('image')) {
    return enclosure.url;
  }

  // Try to extract from content/description HTML
  const htmlContent = (item.contentEncoded || item['content:encoded'] || item.content || item.description || '') as string;
  if (htmlContent) {
    const $ = cheerio.load(htmlContent);
    const img = $('img').first().attr('src');
    if (img) return img;
  }

  return '';
}

// Extract text content from HTML
function extractText(html: string): string {
  if (!html) return '';
  const $ = cheerio.load(html);
  return $.text().trim().slice(0, 500);
}

// Validate category
const validCategories: Category[] = ['National', 'International', 'Sports', 'Business', 'Entertainment', 'Technology', 'Science', 'Health'];
function toCategory(cat: string): Category {
  if (validCategories.includes(cat as Category)) return cat as Category;
  return 'National';
}

// Fetch a single feed with error handling
async function fetchSingleFeed(source: FeedSource): Promise<RawArticle[]> {
  try {
    const feed = await parser.parseURL(source.feedUrl);
    const articles: RawArticle[] = [];

    for (const item of feed.items || []) {
      if (!item.title) continue;

      const timestamp = item.pubDate || item.isoDate || new Date().toISOString();
      const link = item.link || '';
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const itemAny = item as any;
      const content = extractText(
        itemAny.contentEncoded as string || item.content || item.contentSnippet || itemAny.description || ''
      );
      const thumbnail = extractImage(itemAny);

      articles.push({
        id: `${source.id}_${Buffer.from(link || item.title || '').toString('base64').slice(0, 20)}`,
        headline: item.title,
        content,
        thumbnail,
        sourceId: source.id,
        sourceName: source.name,
        sourceType: source.type as SourceType,
        sourceUrl: link,
        siteUrl: source.siteUrl,
        timestamp: new Date(timestamp).toISOString(),
        category: toCategory(source.category),
        link,
      });
    }

    return articles;
  } catch (err) {
    console.error(`Failed to fetch ${source.name} (${source.feedUrl}):`, (err as Error).message);
    return [];
  }
}

// Simple text similarity using word overlap (Jaccard)
function similarity(a: string, b: string): number {
  const wordsA = new Set(a.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w.length > 3));
  const wordsB = new Set(b.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w.length > 3));
  if (wordsA.size === 0 || wordsB.size === 0) return 0;
  let intersection = 0;
  for (const w of wordsA) {
    if (wordsB.has(w)) intersection++;
  }
  return intersection / Math.min(wordsA.size, wordsB.size);
}

// Cluster articles into topics
function clusterArticles(articles: RawArticle[]): { topics: Topic[]; articleMap: Map<string, Article[]>; mediaMap: Map<string, MediaItem[]> } {
  // Sort by time, newest first
  articles.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const clusters: RawArticle[][] = [];
  const assigned = new Set<string>();

  for (const article of articles) {
    if (assigned.has(article.id)) continue;

    const cluster: RawArticle[] = [article];
    assigned.add(article.id);

    for (const other of articles) {
      if (assigned.has(other.id)) continue;
      // Check similarity with cluster seed
      const sim = similarity(article.headline, other.headline);
      if (sim >= 0.35) {
        cluster.push(other);
        assigned.add(other.id);
      }
    }

    clusters.push(cluster);
  }

  const topicsList: Topic[] = [];
  const articleMap = new Map<string, Article[]>();
  const mediaMap = new Map<string, MediaItem[]>();

  for (let i = 0; i < clusters.length; i++) {
    const cluster = clusters[i];
    const topicId = `topic_${i}`;

    // Use the headline from the most prominent source as topic title
    const title = cluster[0].headline;
    const thumbnail = cluster.find(a => a.thumbnail)?.thumbnail || '';

    // Unique sources
    const sourceSet = new Map<string, Source>();
    for (const a of cluster) {
      const parentName = getParentSource(a.sourceName);
      if (!sourceSet.has(parentName)) {
        sourceSet.set(parentName, {
          id: a.sourceId,
          name: parentName,
          type: a.sourceType,
          url: a.siteUrl,
        });
      }
    }
    const sources = Array.from(sourceSet.values());

    // Most recent timestamp
    const lastUpdated = cluster[0].timestamp;

    // Determine category by majority
    const catCounts: Record<string, number> = {};
    for (const a of cluster) {
      catCounts[a.category] = (catCounts[a.category] || 0) + 1;
    }
    const category = Object.entries(catCounts).sort((a, b) => b[1] - a[1])[0][0] as Category;

    // Trend reason
    const recentCount = cluster.filter(a => {
      const diff = Date.now() - new Date(a.timestamp).getTime();
      return diff < 60 * 60 * 1000; // last hour
    }).length;
    let trendReason = `${sources.length} sources reporting`;
    if (recentCount > 2) {
      trendReason = `${recentCount} updates in last hour from ${sources.length} sources`;
    }

    // Build articles for this topic
    const topicArticles: Article[] = cluster.map((a) => ({
      id: a.id,
      headline: a.headline,
      aiHeadline: a.headline, // In production, use AI to rewrite
      content: a.content,
      thumbnail: a.thumbnail,
      source: sourceSet.get(getParentSource(a.sourceName)) || sources[0],
      sourceUrl: a.link,
      timestamp: a.timestamp,
      category: a.category as Category,
      topicId,
      media: [],
    }));

    // Extract media
    const topicMedia: MediaItem[] = cluster
      .filter(a => a.thumbnail)
      .map((a, mi) => ({
        id: `${topicId}_m${mi}`,
        url: a.thumbnail,
        type: 'photo' as const,
        caption: a.headline,
        source: sourceSet.get(getParentSource(a.sourceName)) || sources[0],
        sourceUrl: a.link,
        timestamp: a.timestamp,
        topicId,
        thumbnail: a.thumbnail,
      }));

    // Deduplicate media by URL
    const seenUrls = new Set<string>();
    const dedupedMedia = topicMedia.filter(m => {
      if (seenUrls.has(m.url)) return false;
      seenUrls.add(m.url);
      return true;
    });

    articleMap.set(topicId, topicArticles);
    mediaMap.set(topicId, dedupedMedia);

    topicsList.push({
      id: topicId,
      title,
      thumbnail,
      sourceCount: sources.length,
      sources,
      lastUpdated,
      category,
      coveredByDB: false,
      trendReason,
      status: 'new',
      pinned: false,
      summary: cluster.slice(0, 3).map(a => a.content).filter(Boolean).join(' ').slice(0, 400) || title,
      missingInDB: [],
      otherAngles: sources.length > 1
        ? sources.slice(1).map(s => `Coverage from ${s.name}`)
        : [],
      articleIds: topicArticles.map(a => a.id),
      mediaIds: dedupedMedia.map(m => m.id),
      viewers: [],
    });
  }

  return { topics: topicsList, articleMap, mediaMap };
}

// In-memory cache
let cachedData: {
  topics: Topic[];
  articles: Article[];
  media: MediaItem[];
  sources: Source[];
  fetchedAt: string;
  feedStats: { total: number; succeeded: number; failed: number; articles: number };
} | null = null;
let lastFetchTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function fetchAllFeeds(forceRefresh = false): Promise<typeof cachedData> {
  const now = Date.now();
  if (!forceRefresh && cachedData && now - lastFetchTime < CACHE_TTL) {
    return cachedData;
  }

  console.log(`Fetching ${feedSources.length} RSS feeds...`);
  const startTime = Date.now();

  // Fetch all feeds in parallel with concurrency limit
  const batchSize = 15;
  const allArticles: RawArticle[] = [];
  let succeeded = 0;
  let failed = 0;

  for (let i = 0; i < feedSources.length; i += batchSize) {
    const batch = feedSources.slice(i, i + batchSize);
    const results = await Promise.allSettled(batch.map(src => fetchSingleFeed(src)));
    for (const r of results) {
      if (r.status === 'fulfilled' && r.value.length > 0) {
        allArticles.push(...r.value);
        succeeded++;
      } else {
        failed++;
      }
    }
  }

  const elapsed = Date.now() - startTime;
  console.log(`Fetched ${allArticles.length} articles from ${succeeded}/${feedSources.length} feeds in ${elapsed}ms`);

  // Deduplicate by link
  const seenLinks = new Set<string>();
  const dedupedArticles = allArticles.filter(a => {
    if (!a.link || seenLinks.has(a.link)) return false;
    seenLinks.add(a.link);
    return true;
  });

  // Filter to last 24 hours
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  const recentArticles = dedupedArticles.filter(a => new Date(a.timestamp).getTime() > cutoff);

  // Cluster into topics
  const { topics, articleMap, mediaMap } = clusterArticles(recentArticles);

  // Flatten
  const flatArticles: Article[] = [];
  const flatMedia: MediaItem[] = [];
  const sourceMap = new Map<string, Source>();

  for (const [, arts] of articleMap) {
    flatArticles.push(...arts);
    for (const a of arts) {
      if (!sourceMap.has(a.source.id)) sourceMap.set(a.source.id, a.source);
    }
  }
  for (const [, meds] of mediaMap) {
    flatMedia.push(...meds);
  }

  cachedData = {
    topics,
    articles: flatArticles,
    media: flatMedia,
    sources: Array.from(sourceMap.values()),
    fetchedAt: new Date().toISOString(),
    feedStats: {
      total: feedSources.length,
      succeeded,
      failed,
      articles: flatArticles.length,
    },
  };
  lastFetchTime = now;

  return cachedData;
}
