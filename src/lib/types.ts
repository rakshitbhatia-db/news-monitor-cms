export type Category = 'National' | 'International' | 'Sports' | 'Business' | 'Entertainment' | 'Technology' | 'Science' | 'Health';

export type SourceType = 'Website' | 'Twitter' | 'Agency' | 'Instagram' | 'ePaper';

export type TopicStatus = 'new' | 'under_review' | 'covered' | 'ignored';

export interface Source {
  id: string;
  name: string;
  type: SourceType;
  url: string;
  logoUrl?: string;
}

export interface Article {
  id: string;
  headline: string;
  aiHeadline: string;
  content: string;
  thumbnail: string;
  source: Source;
  sourceUrl: string;
  timestamp: string;
  category: Category;
  topicId: string;
  media: MediaItem[];
}

export interface MediaItem {
  id: string;
  url: string;
  type: 'photo' | 'video';
  caption: string;
  source: Source;
  sourceUrl: string;
  timestamp: string;
  topicId: string;
  thumbnail: string;
}

export interface Topic {
  id: string;
  title: string;
  thumbnail: string;
  sourceCount: number;
  sources: Source[];
  lastUpdated: string;
  category: Category;
  coveredByDB: boolean;
  trendReason: string;
  status: TopicStatus;
  reviewedBy?: string;
  assignedTo?: string;
  pinned: boolean;
  summary: string;
  missingInDB: string[];
  otherAngles: string[];
  articleIds: string[];
  mediaIds: string[];
  viewers: string[];
}

export type TimeFilter = '15m' | '30m' | '1h' | '3h' | '24h' | 'custom';

export type ViewMode = 'all-topics' | 'trending' | 'all-news' | 'all-media' | 'source-management';
