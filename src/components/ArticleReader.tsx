'use client';

import { Article } from '@/lib/types';
import { formatDistanceToNow } from 'date-fns';
import {
  X,
  Copy,
  Sparkles,
  ExternalLink,
  Loader2,
  Play,
  ImageIcon,
  AlertCircle,
  Check,
  FileText,
} from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

const sourceColors: Record<string, string> = {
  A: 'bg-green-500', B: 'bg-blue-500', C: 'bg-purple-500', D: 'bg-pink-500',
  E: 'bg-emerald-500', F: 'bg-cyan-500', G: 'bg-amber-500', H: 'bg-red-500',
  I: 'bg-indigo-500', J: 'bg-orange-500', K: 'bg-teal-500', L: 'bg-lime-600',
  M: 'bg-violet-500', N: 'bg-red-600', O: 'bg-sky-500', P: 'bg-purple-600',
  Q: 'bg-rose-500', R: 'bg-blue-600', S: 'bg-emerald-600', T: 'bg-orange-600',
  U: 'bg-indigo-600', V: 'bg-pink-600', W: 'bg-amber-600', X: 'bg-cyan-600',
  Y: 'bg-lime-500', Z: 'bg-violet-600',
};

function getSourceColor(name: string) {
  return sourceColors[name.charAt(0).toUpperCase()] || 'bg-gray-500';
}

interface ArticleContent {
  title: string;
  content: string;
  paragraphs: string[];
  images: { url: string; caption: string }[];
  siteName: string;
  publishDate: string;
  author: string;
}

interface ArticleReaderProps {
  article: Article;
  onClose: () => void;
}

export default function ArticleReader({ article, onClose }: ArticleReaderProps) {
  const [articleContent, setArticleContent] = useState<ArticleContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [translating, setTranslating] = useState(false);
  const [translated, setTranslated] = useState(false);

  const fetchContent = useCallback(async () => {
    if (!article.sourceUrl) {
      setError('No article URL available');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/article-content?url=${encodeURIComponent(article.sourceUrl)}`);
      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || 'Failed to load article');
        return;
      }

      setArticleContent(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch article content');
    } finally {
      setLoading(false);
    }
  }, [article.sourceUrl]);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleCopy = async () => {
    const text = articleContent
      ? `${articleContent.title}\n\n${articleContent.content}`
      : `${article.headline}\n\n${article.content}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTranslate = () => {
    setTranslating(true);
    // Simulate translation delay (in production, use a real API)
    setTimeout(() => {
      setTranslating(false);
      setTranslated(!translated);
    }, 1000);
  };

  // Determine images to show
  const images = articleContent?.images?.length
    ? articleContent.images
    : article.thumbnail
    ? [{ url: article.thumbnail, caption: article.headline }]
    : [];

  const featuredImage = images[selectedImage] || images[0];
  const displayTitle = articleContent?.title || article.headline;
  const displayContent = articleContent?.content || article.content;
  const displayParagraphs = articleContent?.paragraphs || (article.content ? [article.content] : []);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Slide-in Panel */}
      <div className="fixed top-0 right-0 h-full w-[520px] max-w-[90vw] bg-white z-50 shadow-2xl flex flex-col animate-slide-in">
        {/* Header: Source + Close */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${getSourceColor(article.source.name)}`}>
              {article.source.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <span className="font-semibold text-sm text-gray-900">{article.source.name}</span>
              <span className="text-xs text-gray-400 ml-2">
                {formatDistanceToNow(new Date(article.timestamp), { addSuffix: false })} ago
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Action buttons bar */}
        <div className="flex items-center gap-2 px-5 py-2.5 border-b border-gray-100 shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied!' : 'Copy text'}
          </button>
          <button
            onClick={handleTranslate}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm border rounded-lg transition-colors font-medium ${
              translated
                ? 'border-orange-200 bg-orange-50 text-orange-600'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
            disabled={translating}
          >
            {translating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            Translate to Hindi
          </button>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-orange-500 hover:text-orange-600 font-medium ml-auto"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View original
          </a>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
              <p className="text-sm text-gray-400">Fetching article content...</p>
            </div>
          ) : error ? (
            <div className="px-5 py-5">
              {/* Show error but still display what we have from RSS */}
              <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-5">
                <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-amber-700 font-medium">Could not fetch full article</p>
                  <p className="text-xs text-amber-600 mt-0.5">{error}</p>
                </div>
              </div>

              {/* Show RSS content as fallback */}
              <h2 className="text-lg font-bold text-gray-900 leading-snug mb-4">{article.headline}</h2>
              {article.thumbnail && (
                <div className="rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <img
                    src={article.thumbnail}
                    alt=""
                    className="w-full h-56 object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                </div>
              )}
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{article.content}</p>
            </div>
          ) : (
            <div className="px-5 py-4">
              {/* Title */}
              <h2 className="text-lg font-bold text-gray-900 leading-snug mb-4">{displayTitle}</h2>

              {/* Featured image */}
              {featuredImage && (
                <div className="mb-3">
                  <div className="relative rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={featuredImage.url}
                      alt={featuredImage.caption}
                      className="w-full h-64 object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    {/* Caption overlay */}
                    {featuredImage.caption && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
                        <p className="text-white text-xs leading-relaxed line-clamp-2">
                          {featuredImage.caption}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Thumbnail strip */}
                  {images.length > 1 && (
                    <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1">
                      {images.slice(0, 8).map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImage(idx)}
                          className={`relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                            idx === selectedImage
                              ? 'border-orange-500 shadow-sm'
                              : 'border-transparent hover:border-gray-300'
                          }`}
                        >
                          <img
                            src={img.url}
                            alt=""
                            className="w-full h-full object-cover"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                          />
                        </button>
                      ))}
                      {images.length > 8 && (
                        <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
                          <span className="text-xs font-medium text-gray-500">+{images.length - 8}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Author + Date meta */}
              {(articleContent?.author || articleContent?.publishDate) && (
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-4 pb-3 border-b border-gray-100">
                  {articleContent.author && (
                    <span className="font-medium text-gray-600">By {articleContent.author}</span>
                  )}
                  {articleContent.author && articleContent.publishDate && (
                    <span className="text-gray-300">·</span>
                  )}
                  {articleContent.publishDate && (
                    <span>
                      {new Date(articleContent.publishDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  )}
                </div>
              )}

              {/* Article body */}
              <div className="space-y-3.5">
                {displayParagraphs.length > 0 ? (
                  displayParagraphs.map((para, idx) => (
                    <p key={idx} className="text-sm text-gray-700 leading-relaxed">
                      {para}
                    </p>
                  ))
                ) : displayContent ? (
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {displayContent}
                  </p>
                ) : (
                  <div className="text-center py-8">
                    <ImageIcon className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">No article content available</p>
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-orange-500 hover:text-orange-600 mt-2 inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Read on original site
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        <div className="shrink-0 border-t border-gray-100 px-5 py-3 flex items-center gap-2 bg-gray-50/80">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-white transition-colors bg-white"
          >
            <Copy className="w-3.5 h-3.5" /> Copy All
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors ml-auto font-medium">
            <FileText className="w-3.5 h-3.5" /> Create DB Article
          </button>
        </div>
      </div>
    </>
  );
}
