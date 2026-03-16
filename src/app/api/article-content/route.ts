import { NextRequest, NextResponse } from 'next/server';
import * as cheerio from 'cheerio';

export const dynamic = 'force-dynamic';

// Selectors to remove noise from article pages
const REMOVE_SELECTORS = [
  'script', 'style', 'noscript', 'iframe', 'svg',
  'nav', 'header', 'footer', 'aside',
  '.ad', '.ads', '.advertisement', '.social-share', '.share-buttons',
  '.comments', '.comment-section', '#comments',
  '.sidebar', '.widget', '.newsletter', '.popup',
  '.related-articles', '.recommended', '.also-read',
  '.breadcrumb', '.pagination', '.nav',
  '[role="navigation"]', '[role="banner"]', '[role="complementary"]',
];

// Common article content selectors (ordered by priority)
const ARTICLE_SELECTORS = [
  'article .story-detail', 'article .article-body', 'article .story-body',
  '.article-content', '.article-body', '.story-detail', '.story-body',
  '.post-content', '.entry-content', '.article__content',
  '.content-body', '.story-content', '.news-detail',
  '.article-text', '.main-content', '.full-article',
  '[itemprop="articleBody"]', '[data-article-body]',
  'article', 'main', '.content',
];

// Common image selectors for article featured images
const IMAGE_SELECTORS = [
  '.article-image img', '.story-image img', '.featured-image img',
  '.article-hero img', '.hero-image img', '.lead-image img',
  'article picture img', 'article figure img', 'article img',
  '[itemprop="image"]', 'meta[property="og:image"]',
  '.main-content img', '.post-content img',
];

interface ExtractedArticle {
  title: string;
  content: string;
  paragraphs: string[];
  images: { url: string; caption: string }[];
  siteName: string;
  publishDate: string;
  author: string;
}

function extractArticleContent(html: string, url: string): ExtractedArticle {
  const $ = cheerio.load(html);

  // Remove noise elements
  REMOVE_SELECTORS.forEach(sel => $(sel).remove());

  // Extract title
  const title =
    $('meta[property="og:title"]').attr('content') ||
    $('h1').first().text().trim() ||
    $('title').text().trim() ||
    '';

  // Extract site name
  const siteName =
    $('meta[property="og:site_name"]').attr('content') ||
    $('meta[name="application-name"]').attr('content') ||
    new URL(url).hostname.replace('www.', '') ||
    '';

  // Extract publish date
  const publishDate =
    $('meta[property="article:published_time"]').attr('content') ||
    $('time').first().attr('datetime') ||
    $('meta[name="publish-date"]').attr('content') ||
    $('meta[name="date"]').attr('content') ||
    '';

  // Extract author
  const author =
    $('meta[name="author"]').attr('content') ||
    $('[rel="author"]').first().text().trim() ||
    $('[itemprop="author"]').first().text().trim() ||
    $('.author-name').first().text().trim() ||
    $('meta[property="article:author"]').attr('content') ||
    '';

  // Extract images
  const images: { url: string; caption: string }[] = [];
  const seenUrls = new Set<string>();

  // First check og:image
  const ogImage = $('meta[property="og:image"]').attr('content');
  if (ogImage && !seenUrls.has(ogImage)) {
    seenUrls.add(ogImage);
    images.push({ url: ogImage, caption: $('meta[property="og:image:alt"]').attr('content') || title });
  }

  // Then check article images
  for (const sel of IMAGE_SELECTORS) {
    $(sel).each((_, el) => {
      const imgUrl = $(el).attr('src') || $(el).attr('data-src') || $(el).attr('content') || '';
      if (imgUrl && !seenUrls.has(imgUrl) && !imgUrl.includes('icon') && !imgUrl.includes('logo')) {
        // Skip tiny images (tracking pixels etc)
        const width = parseInt($(el).attr('width') || '999');
        const height = parseInt($(el).attr('height') || '999');
        if (width > 100 && height > 50) {
          seenUrls.add(imgUrl);
          const caption =
            $(el).attr('alt') ||
            $(el).closest('figure').find('figcaption').text().trim() ||
            $(el).parent().find('.caption').text().trim() ||
            '';
          images.push({
            url: imgUrl.startsWith('http') ? imgUrl : new URL(imgUrl, url).href,
            caption,
          });
        }
      }
    });
    if (images.length >= 10) break;
  }

  // Extract article content
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let contentElement: any = null;

  for (const sel of ARTICLE_SELECTORS) {
    const found = $(sel).first();
    if (found.length && found.text().trim().length > 200) {
      contentElement = found;
      break;
    }
  }

  // Fallback: find the element with the most <p> tags
  if (!contentElement) {
    let maxParagraphs = 0;
    $('div, section').each((_, el) => {
      const pCount = $(el).find('p').length;
      if (pCount > maxParagraphs) {
        maxParagraphs = pCount;
        contentElement = $(el);
      }
    });
  }

  // Extract paragraphs
  const paragraphs: string[] = [];
  if (contentElement) {
    $(contentElement).find('p').each((_: number, el: unknown) => {
      const text = $(el as string).text().trim();
      if (text.length > 20) {
        paragraphs.push(text);
      }
    });

    // If no paragraphs found, try splitting by line breaks
    if (paragraphs.length === 0) {
      const rawText = $(contentElement).text().trim();
      const lines = rawText.split(/\n+/).map((l: string) => l.trim()).filter((l: string) => l.length > 20);
      paragraphs.push(...lines.slice(0, 50));
    }
  }

  // Full content text
  const content = paragraphs.join('\n\n');

  return {
    title,
    content,
    paragraphs,
    images: images.slice(0, 10),
    siteName,
    publishDate,
    author,
  };
}

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get('url');
  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9,hi;q=0.8',
      },
      signal: controller.signal,
      redirect: 'follow',
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch article: ${response.status}` },
        { status: 502 }
      );
    }

    const html = await response.text();
    const extracted = extractArticleContent(html, url);

    return NextResponse.json({
      success: true,
      url,
      ...extracted,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json(
      { error: `Failed to extract article: ${message}` },
      { status: 500 }
    );
  }
}
