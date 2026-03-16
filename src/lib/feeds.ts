export interface FeedSource {
  id: string;
  name: string;
  type: 'Website' | 'Agency' | 'Twitter' | 'ePaper' | 'Google News';
  category: string; // default category
  feedUrl: string;
  siteUrl: string;
  language: 'en' | 'hi' | 'multi';
}

// Comprehensive list of Indian & international news RSS feeds
export const feedSources: FeedSource[] = [
  // ===== AGENCIES =====
  { id: 'pti', name: 'PTI', type: 'Agency', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=site:ptinews.com&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://ptinews.com', language: 'en' },
  { id: 'ani-national', name: 'ANI - National', type: 'Agency', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=source:ANI+India&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://aninews.in', language: 'en' },
  { id: 'reuters-india', name: 'Reuters India', type: 'Agency', category: 'International', feedUrl: 'https://news.google.com/rss/search?q=source:Reuters+India&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://reuters.com', language: 'en' },

  // ===== MAJOR NATIONAL - ENGLISH =====
  { id: 'ndtv-top', name: 'NDTV - Top Stories', type: 'Website', category: 'National', feedUrl: 'https://feeds.feedburner.com/ndtvnews-top-stories', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-india', name: 'NDTV - India', type: 'Website', category: 'National', feedUrl: 'https://feeds.feedburner.com/ndtvnews-india-news', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-world', name: 'NDTV - World', type: 'Website', category: 'International', feedUrl: 'https://feeds.feedburner.com/ndtvnews-world-news', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-business', name: 'NDTV - Business', type: 'Website', category: 'Business', feedUrl: 'https://feeds.feedburner.com/ndtvprofit-latest', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-sports', name: 'NDTV - Sports', type: 'Website', category: 'Sports', feedUrl: 'https://feeds.feedburner.com/ndtvsports-latest', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-entertainment', name: 'NDTV - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://feeds.feedburner.com/ndtvmovies-latest', siteUrl: 'https://ndtv.com', language: 'en' },
  { id: 'ndtv-science', name: 'NDTV - Science', type: 'Website', category: 'Science', feedUrl: 'https://feeds.feedburner.com/ndtv/science', siteUrl: 'https://ndtv.com', language: 'en' },

  { id: 'toi-top', name: 'Times of India - Top', type: 'Website', category: 'National', feedUrl: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-india', name: 'Times of India - India', type: 'Website', category: 'National', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-world', name: 'Times of India - World', type: 'Website', category: 'International', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-business', name: 'Times of India - Business', type: 'Website', category: 'Business', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/1898055.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-sports', name: 'Times of India - Sports', type: 'Website', category: 'Sports', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/4719148.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-entertainment', name: 'Times of India - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/1081479906.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-tech', name: 'Times of India - Technology', type: 'Website', category: 'Technology', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/66949542.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },
  { id: 'toi-science', name: 'Times of India - Science', type: 'Website', category: 'Science', feedUrl: 'https://timesofindia.indiatimes.com/rssfeeds/39872718.cms', siteUrl: 'https://timesofindia.indiatimes.com', language: 'en' },

  { id: 'ht-top', name: 'Hindustan Times - Top', type: 'Website', category: 'National', feedUrl: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },
  { id: 'ht-world', name: 'Hindustan Times - World', type: 'Website', category: 'International', feedUrl: 'https://www.hindustantimes.com/feeds/rss/world-news/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },
  { id: 'ht-business', name: 'Hindustan Times - Business', type: 'Website', category: 'Business', feedUrl: 'https://www.hindustantimes.com/feeds/rss/business/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },
  { id: 'ht-cricket', name: 'Hindustan Times - Cricket', type: 'Website', category: 'Sports', feedUrl: 'https://www.hindustantimes.com/feeds/rss/cricket/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },
  { id: 'ht-entertainment', name: 'Hindustan Times - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://www.hindustantimes.com/feeds/rss/entertainment/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },
  { id: 'ht-tech', name: 'Hindustan Times - Technology', type: 'Website', category: 'Technology', feedUrl: 'https://www.hindustantimes.com/feeds/rss/technology/rssfeed.xml', siteUrl: 'https://hindustantimes.com', language: 'en' },

  { id: 'thehindu-top', name: 'The Hindu - Top', type: 'Website', category: 'National', feedUrl: 'https://www.thehindu.com/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-national', name: 'The Hindu - National', type: 'Website', category: 'National', feedUrl: 'https://www.thehindu.com/news/national/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-intl', name: 'The Hindu - International', type: 'Website', category: 'International', feedUrl: 'https://www.thehindu.com/news/international/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-business', name: 'The Hindu - Business', type: 'Website', category: 'Business', feedUrl: 'https://www.thehindu.com/business/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-sport', name: 'The Hindu - Sport', type: 'Website', category: 'Sports', feedUrl: 'https://www.thehindu.com/sport/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-entertainment', name: 'The Hindu - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://www.thehindu.com/entertainment/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },
  { id: 'thehindu-sci-tech', name: 'The Hindu - Sci-Tech', type: 'Website', category: 'Technology', feedUrl: 'https://www.thehindu.com/sci-tech/feeder/default.rss', siteUrl: 'https://thehindu.com', language: 'en' },

  { id: 'ie-top', name: 'Indian Express - Top', type: 'Website', category: 'National', feedUrl: 'https://indianexpress.com/section/india/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },
  { id: 'ie-world', name: 'Indian Express - World', type: 'Website', category: 'International', feedUrl: 'https://indianexpress.com/section/world/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },
  { id: 'ie-business', name: 'Indian Express - Business', type: 'Website', category: 'Business', feedUrl: 'https://indianexpress.com/section/business/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },
  { id: 'ie-sports', name: 'Indian Express - Sports', type: 'Website', category: 'Sports', feedUrl: 'https://indianexpress.com/section/sports/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },
  { id: 'ie-entertainment', name: 'Indian Express - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://indianexpress.com/section/entertainment/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },
  { id: 'ie-tech', name: 'Indian Express - Technology', type: 'Website', category: 'Technology', feedUrl: 'https://indianexpress.com/section/technology/feed/', siteUrl: 'https://indianexpress.com', language: 'en' },

  { id: 'it-top', name: 'India Today - Top', type: 'Website', category: 'National', feedUrl: 'https://www.indiatoday.in/rss/home', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-india', name: 'India Today - India', type: 'Website', category: 'National', feedUrl: 'https://www.indiatoday.in/rss/india', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-world', name: 'India Today - World', type: 'Website', category: 'International', feedUrl: 'https://www.indiatoday.in/rss/world', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-business', name: 'India Today - Business', type: 'Website', category: 'Business', feedUrl: 'https://www.indiatoday.in/rss/business', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-sports', name: 'India Today - Sports', type: 'Website', category: 'Sports', feedUrl: 'https://www.indiatoday.in/rss/sports', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-entertainment', name: 'India Today - Entertainment', type: 'Website', category: 'Entertainment', feedUrl: 'https://www.indiatoday.in/rss/entertainment', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-tech', name: 'India Today - Technology', type: 'Website', category: 'Technology', feedUrl: 'https://www.indiatoday.in/rss/technology', siteUrl: 'https://indiatoday.in', language: 'en' },
  { id: 'it-science', name: 'India Today - Science', type: 'Website', category: 'Science', feedUrl: 'https://www.indiatoday.in/rss/science', siteUrl: 'https://indiatoday.in', language: 'en' },

  // ===== MORE ENGLISH =====
  { id: 'deccan-herald', name: 'Deccan Herald', type: 'Website', category: 'National', feedUrl: 'https://www.deccanherald.com/rss/national.rss', siteUrl: 'https://deccanherald.com', language: 'en' },
  { id: 'telegraph', name: 'The Telegraph', type: 'Website', category: 'National', feedUrl: 'https://www.telegraphindia.com/rss/india', siteUrl: 'https://telegraphindia.com', language: 'en' },
  { id: 'livemint-top', name: 'LiveMint - Top', type: 'Website', category: 'Business', feedUrl: 'https://www.livemint.com/rss/news', siteUrl: 'https://livemint.com', language: 'en' },
  { id: 'livemint-market', name: 'LiveMint - Markets', type: 'Website', category: 'Business', feedUrl: 'https://www.livemint.com/rss/markets', siteUrl: 'https://livemint.com', language: 'en' },
  { id: 'et-top', name: 'Economic Times - Top', type: 'Website', category: 'Business', feedUrl: 'https://economictimes.indiatimes.com/rssfeedstopstories.cms', siteUrl: 'https://economictimes.indiatimes.com', language: 'en' },
  { id: 'et-markets', name: 'Economic Times - Markets', type: 'Website', category: 'Business', feedUrl: 'https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms', siteUrl: 'https://economictimes.indiatimes.com', language: 'en' },
  { id: 'firstpost', name: 'Firstpost', type: 'Website', category: 'National', feedUrl: 'https://www.firstpost.com/rss/india.xml', siteUrl: 'https://firstpost.com', language: 'en' },
  { id: 'scroll', name: 'Scroll.in', type: 'Website', category: 'National', feedUrl: 'https://scroll.in/rss/feed', siteUrl: 'https://scroll.in', language: 'en' },
  { id: 'thewire', name: 'The Wire', type: 'Website', category: 'National', feedUrl: 'https://thewire.in/feed', siteUrl: 'https://thewire.in', language: 'en' },
  { id: 'news18', name: 'News18', type: 'Website', category: 'National', feedUrl: 'https://www.news18.com/commonfeeds/v1/eng/rss/india.xml', siteUrl: 'https://news18.com', language: 'en' },
  { id: 'zee-top', name: 'Zee News - Top', type: 'Website', category: 'National', feedUrl: 'https://zeenews.india.com/rss/india-national-news.xml', siteUrl: 'https://zeenews.india.com', language: 'en' },

  // ===== HINDI NEWS =====
  { id: 'db-national', name: 'Dainik Bhaskar - National', type: 'ePaper', category: 'National', feedUrl: 'https://www.bhaskar.com/rss-feed/1061/', siteUrl: 'https://dainikbhaskar.com', language: 'hi' },
  { id: 'navbharat', name: 'Navbharat Times', type: 'ePaper', category: 'National', feedUrl: 'https://navbharattimes.indiatimes.com/rssfeedsdefault.cms', siteUrl: 'https://navbharattimes.indiatimes.com', language: 'hi' },
  { id: 'aajtak', name: 'Aaj Tak', type: 'Website', category: 'National', feedUrl: 'https://www.aajtak.in/rss/india', siteUrl: 'https://aajtak.in', language: 'hi' },
  { id: 'amarujala', name: 'Amar Ujala', type: 'ePaper', category: 'National', feedUrl: 'https://www.amarujala.com/rss/india-news.xml', siteUrl: 'https://amarujala.com', language: 'hi' },

  // ===== INTERNATIONAL =====
  { id: 'bbc-top', name: 'BBC News - Top', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-world', name: 'BBC News - World', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-asia', name: 'BBC News - Asia', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/world/asia/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'aljazeera', name: 'Al Jazeera', type: 'Website', category: 'International', feedUrl: 'https://www.aljazeera.com/xml/rss/all.xml', siteUrl: 'https://aljazeera.com', language: 'en' },
  { id: 'guardian-world', name: 'The Guardian - World', type: 'Website', category: 'International', feedUrl: 'https://www.theguardian.com/world/rss', siteUrl: 'https://theguardian.com', language: 'en' },
  { id: 'nyt-world', name: 'New York Times - World', type: 'Website', category: 'International', feedUrl: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml', siteUrl: 'https://nytimes.com', language: 'en' },

  // ===== SPORTS SPECIFIC =====
  { id: 'espn-cricket', name: 'ESPNCricinfo', type: 'Website', category: 'Sports', feedUrl: 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml', siteUrl: 'https://espncricinfo.com', language: 'en' },
  { id: 'cricbuzz', name: 'Cricbuzz', type: 'Website', category: 'Sports', feedUrl: 'https://www.cricbuzz.com/rss/cb-top', siteUrl: 'https://cricbuzz.com', language: 'en' },

  // ===== TECH SPECIFIC =====
  { id: 'gadgets360', name: 'Gadgets 360', type: 'Website', category: 'Technology', feedUrl: 'https://feeds.feedburner.com/gadgets360-latest', siteUrl: 'https://gadgets360.com', language: 'en' },

  // ===== GOOGLE NEWS TOPICS (catches everything) =====
  { id: 'gn-india', name: 'Google News - India', type: 'Google News', category: 'National', feedUrl: 'https://news.google.com/rss/topics/CAAqIQgKIhtDQkFTRGdvSUwyMHZNRFZ4ZERBU0FtVnVLQUFQAQ?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-world', name: 'Google News - World', type: 'Google News', category: 'International', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx1YlY4U0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-business', name: 'Google News - Business', type: 'Google News', category: 'Business', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGx6TVdZU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-tech', name: 'Google News - Technology', type: 'Google News', category: 'Technology', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-sports', name: 'Google News - Sports', type: 'Google News', category: 'Sports', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp1ZEdvU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-entertainment', name: 'Google News - Entertainment', type: 'Google News', category: 'Entertainment', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNREpxYW5RU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-health', name: 'Google News - Health', type: 'Google News', category: 'Health', feedUrl: 'https://news.google.com/rss/topics/CAAqIQgKIhtDQkFTRGdvSUwyMHZNR3QwTlRFU0FtVnVLQUFQAQ?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
  { id: 'gn-science', name: 'Google News - Science', type: 'Google News', category: 'Science', feedUrl: 'https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFp0Y1RjU0FtVnVHZ0pKVGlnQVAB?hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.google.com', language: 'en' },
];

// Extract unique parent source names (e.g., "NDTV", "Times of India")
export function getParentSource(name: string): string {
  const parts = name.split(' - ');
  return parts[0].trim();
}

export function getSourcesByParent(): Record<string, FeedSource[]> {
  const groups: Record<string, FeedSource[]> = {};
  for (const src of feedSources) {
    const parent = getParentSource(src.name);
    if (!groups[parent]) groups[parent] = [];
    groups[parent].push(src);
  }
  return groups;
}
