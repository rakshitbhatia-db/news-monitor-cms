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
// Sources from: Global EOD News Sources Listing
export const feedSources: FeedSource[] = [
  // ===== AGENCIES =====
  { id: 'pti', name: 'PTI', type: 'Agency', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=site:ptinews.com&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://ptinews.com', language: 'en' },
  { id: 'ani-national', name: 'ANI - National', type: 'Agency', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=source:ANI+India&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://aninews.in', language: 'en' },
  { id: 'reuters-india', name: 'Reuters India', type: 'Agency', category: 'International', feedUrl: 'https://news.google.com/rss/search?q=source:Reuters+India&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://reuters.com', language: 'en' },
  { id: 'ap', name: 'AP News', type: 'Agency', category: 'International', feedUrl: 'https://news.google.com/rss/search?q=source:AP&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://apnews.com', language: 'en' },
  { id: 'afp', name: 'AFP', type: 'Agency', category: 'International', feedUrl: 'https://news.google.com/rss/search?q=source:AFP&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://www.afp.com', language: 'en' },
  { id: 'ians', name: 'IANS', type: 'Agency', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=source:IANS+India&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://ians.in', language: 'en' },
  { id: 'xinhua', name: 'Xinhua News Agency', type: 'Agency', category: 'International', feedUrl: 'https://news.google.com/rss/search?q=source:Xinhua&hl=en&gl=US&ceid=US:en', siteUrl: 'https://english.news.cn', language: 'en' },
  { id: 'tass', name: 'TASS', type: 'Agency', category: 'International', feedUrl: 'https://tass.com/rss/v2.xml', siteUrl: 'https://tass.com', language: 'en' },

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
  { id: 'abp-news', name: 'ABP News', type: 'Website', category: 'National', feedUrl: 'https://news.google.com/rss/search?q=site:news.abplive.com&hl=en-IN&gl=IN&ceid=IN:en', siteUrl: 'https://news.abplive.com', language: 'en' },
  { id: 'theprint', name: 'The Print', type: 'Website', category: 'National', feedUrl: 'https://theprint.in/feed/', siteUrl: 'https://theprint.in', language: 'en' },
  { id: 'businessstandard-top', name: 'Business Standard - Top', type: 'Website', category: 'Business', feedUrl: 'https://www.business-standard.com/rss/home_page_top_stories.rss', siteUrl: 'https://business-standard.com', language: 'en' },
  { id: 'businessstandard-markets', name: 'Business Standard - Markets', type: 'Website', category: 'Business', feedUrl: 'https://www.business-standard.com/rss/markets-106.rss', siteUrl: 'https://business-standard.com', language: 'en' },
  { id: 'moneycontrol-top', name: 'Moneycontrol - Top', type: 'Website', category: 'Business', feedUrl: 'https://www.moneycontrol.com/rss/latestnews.xml', siteUrl: 'https://moneycontrol.com', language: 'en' },
  { id: 'moneycontrol-markets', name: 'Moneycontrol - Markets', type: 'Website', category: 'Business', feedUrl: 'https://www.moneycontrol.com/rss/marketreports.xml', siteUrl: 'https://moneycontrol.com', language: 'en' },
  { id: 'cnbc-tv18', name: 'CNBCTV18', type: 'Website', category: 'Business', feedUrl: 'https://www.cnbctv18.com/commonfeeds/v1/cne/rss/most-popular.xml', siteUrl: 'https://cnbctv18.com', language: 'en' },

  // ===== HINDI NEWS =====
  { id: 'db-national', name: 'Dainik Bhaskar - National', type: 'ePaper', category: 'National', feedUrl: 'https://www.bhaskar.com/rss-feed/1061/', siteUrl: 'https://dainikbhaskar.com', language: 'hi' },
  { id: 'db-business', name: 'Dainik Bhaskar - Business', type: 'ePaper', category: 'Business', feedUrl: 'https://www.bhaskar.com/rss-feed/1034/', siteUrl: 'https://dainikbhaskar.com', language: 'hi' },
  { id: 'db-sports', name: 'Dainik Bhaskar - Sports', type: 'ePaper', category: 'Sports', feedUrl: 'https://www.bhaskar.com/rss-feed/1067/', siteUrl: 'https://dainikbhaskar.com', language: 'hi' },
  { id: 'navbharat', name: 'Navbharat Times', type: 'ePaper', category: 'National', feedUrl: 'https://navbharattimes.indiatimes.com/rssfeedsdefault.cms', siteUrl: 'https://navbharattimes.indiatimes.com', language: 'hi' },
  { id: 'aajtak', name: 'Aaj Tak', type: 'Website', category: 'National', feedUrl: 'https://www.aajtak.in/rss/india', siteUrl: 'https://aajtak.in', language: 'hi' },
  { id: 'aajtak-world', name: 'Aaj Tak - World', type: 'Website', category: 'International', feedUrl: 'https://www.aajtak.in/rss/world', siteUrl: 'https://aajtak.in', language: 'hi' },
  { id: 'aajtak-business', name: 'Aaj Tak - Business', type: 'Website', category: 'Business', feedUrl: 'https://www.aajtak.in/rss/business', siteUrl: 'https://aajtak.in', language: 'hi' },
  { id: 'amarujala', name: 'Amar Ujala', type: 'ePaper', category: 'National', feedUrl: 'https://www.amarujala.com/rss/india-news.xml', siteUrl: 'https://amarujala.com', language: 'hi' },
  { id: 'jansatta', name: 'Jansatta', type: 'ePaper', category: 'National', feedUrl: 'https://www.jansatta.com/feed/', siteUrl: 'https://jansatta.com', language: 'hi' },
  { id: 'livehindustan', name: 'Live Hindustan', type: 'ePaper', category: 'National', feedUrl: 'https://feed.livehindustan.com/rss/3127', siteUrl: 'https://livehindustan.com', language: 'hi' },

  // ===== INTERNATIONAL =====
  { id: 'bbc-top', name: 'BBC News - Top', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-world', name: 'BBC News - World', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/world/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-asia', name: 'BBC News - Asia', type: 'Website', category: 'International', feedUrl: 'https://feeds.bbci.co.uk/news/world/asia/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-business', name: 'BBC News - Business', type: 'Website', category: 'Business', feedUrl: 'https://feeds.bbci.co.uk/news/business/rss.xml', siteUrl: 'https://bbc.com/news', language: 'en' },
  { id: 'bbc-sports', name: 'BBC Sports', type: 'Website', category: 'Sports', feedUrl: 'https://feeds.bbci.co.uk/sport/rss.xml', siteUrl: 'https://bbc.com/sport', language: 'en' },
  { id: 'aljazeera', name: 'Al Jazeera', type: 'Website', category: 'International', feedUrl: 'https://www.aljazeera.com/xml/rss/all.xml', siteUrl: 'https://aljazeera.com', language: 'en' },
  { id: 'guardian-world', name: 'The Guardian - World', type: 'Website', category: 'International', feedUrl: 'https://www.theguardian.com/world/rss', siteUrl: 'https://theguardian.com', language: 'en' },
  { id: 'nyt-world', name: 'New York Times - World', type: 'Website', category: 'International', feedUrl: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml', siteUrl: 'https://nytimes.com', language: 'en' },
  { id: 'nyt-business', name: 'New York Times - Business', type: 'Website', category: 'Business', feedUrl: 'https://rss.nytimes.com/services/xml/rss/nyt/Business.xml', siteUrl: 'https://nytimes.com', language: 'en' },
  { id: 'wapo', name: 'Washington Post', type: 'Website', category: 'International', feedUrl: 'https://feeds.washingtonpost.com/rss/world', siteUrl: 'https://washingtonpost.com', language: 'en' },
  { id: 'bloomberg-top', name: 'Bloomberg', type: 'Website', category: 'Business', feedUrl: 'https://news.google.com/rss/search?q=source:Bloomberg&hl=en&gl=US&ceid=US:en', siteUrl: 'https://bloomberg.com', language: 'en' },
  { id: 'cnn-top', name: 'CNN - Top', type: 'Website', category: 'International', feedUrl: 'http://rss.cnn.com/rss/edition.rss', siteUrl: 'https://cnn.com', language: 'en' },
  { id: 'cnn-world', name: 'CNN - World', type: 'Website', category: 'International', feedUrl: 'http://rss.cnn.com/rss/edition_world.rss', siteUrl: 'https://cnn.com', language: 'en' },
  { id: 'dailymail', name: 'Daily Mail', type: 'Website', category: 'International', feedUrl: 'https://www.dailymail.co.uk/articles.rss', siteUrl: 'https://dailymail.co.uk', language: 'en' },
  { id: 'france24', name: 'France 24', type: 'Website', category: 'International', feedUrl: 'https://www.france24.com/en/rss', siteUrl: 'https://france24.com', language: 'en' },
  { id: 'timesofisrael', name: 'Times of Israel', type: 'Website', category: 'International', feedUrl: 'https://www.timesofisrael.com/feed/', siteUrl: 'https://timesofisrael.com', language: 'en' },
  { id: 'gulfnews', name: 'Gulf News', type: 'Website', category: 'International', feedUrl: 'https://gulfnews.com/rss', siteUrl: 'https://gulfnews.com', language: 'en' },
  { id: 'economist', name: 'The Economist', type: 'Website', category: 'International', feedUrl: 'https://www.economist.com/international/rss.xml', siteUrl: 'https://economist.com', language: 'en' },
  { id: 'rt', name: 'RT', type: 'Website', category: 'International', feedUrl: 'https://www.rt.com/rss/news/', siteUrl: 'https://rt.com', language: 'en' },

  // ===== SOUTH ASIA & NEIGHBOURS =====
  { id: 'dawn', name: 'Dawn - Pakistan', type: 'Website', category: 'International', feedUrl: 'https://www.dawn.com/feeds/home', siteUrl: 'https://dawn.com', language: 'en' },
  { id: 'geo-pakistan', name: 'Geo News - Pakistan', type: 'Website', category: 'International', feedUrl: 'https://www.geo.tv/rss/1/0', siteUrl: 'https://geo.tv', language: 'en' },
  { id: 'dhaka-tribune', name: 'Dhaka Tribune', type: 'Website', category: 'International', feedUrl: 'https://www.dhakatribune.com/feed', siteUrl: 'https://dhakatribune.com', language: 'en' },
  { id: 'scmp', name: 'South China Morning Post', type: 'Website', category: 'International', feedUrl: 'https://www.scmp.com/rss/91/feed', siteUrl: 'https://scmp.com', language: 'en' },
  { id: 'globaltimes', name: 'Global Times - China', type: 'Website', category: 'International', feedUrl: 'https://www.globaltimes.cn/rss/outbrain.xml', siteUrl: 'https://globaltimes.cn', language: 'en' },
  { id: 'bangkokpost', name: 'Bangkok Post', type: 'Website', category: 'International', feedUrl: 'https://search.bangkokpost.com/rss/data/topstories.xml', siteUrl: 'https://bangkokpost.com', language: 'en' },
  { id: 'dailymirror-lk', name: 'Daily Mirror - Sri Lanka', type: 'Website', category: 'International', feedUrl: 'https://www.dailymirror.lk/RSS_Feeds/breaking-news/108', siteUrl: 'https://dailymirror.lk', language: 'en' },
  { id: 'irna', name: 'IRNA - Iran', type: 'Website', category: 'International', feedUrl: 'https://en.irna.ir/rss', siteUrl: 'https://en.irna.ir', language: 'en' },
  { id: 'presstv', name: 'Press TV - Iran', type: 'Website', category: 'International', feedUrl: 'https://www.presstv.ir/RSS', siteUrl: 'https://presstv.ir', language: 'en' },

  // ===== SPORTS SPECIFIC =====
  { id: 'espn-top', name: 'ESPN - Top', type: 'Website', category: 'Sports', feedUrl: 'https://www.espn.com/espn/rss/news', siteUrl: 'https://espn.com', language: 'en' },
  { id: 'espn-cricket', name: 'ESPNCricinfo', type: 'Website', category: 'Sports', feedUrl: 'https://www.espncricinfo.com/rss/content/story/feeds/0.xml', siteUrl: 'https://espncricinfo.com', language: 'en' },
  { id: 'cricbuzz', name: 'Cricbuzz', type: 'Website', category: 'Sports', feedUrl: 'https://www.cricbuzz.com/rss/cb-top', siteUrl: 'https://cricbuzz.com', language: 'en' },
  { id: 'cricket-au', name: 'Cricket Australia', type: 'Website', category: 'Sports', feedUrl: 'https://news.google.com/rss/search?q=source:cricket.com.au&hl=en&gl=AU&ceid=AU:en', siteUrl: 'https://cricket.com.au', language: 'en' },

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
