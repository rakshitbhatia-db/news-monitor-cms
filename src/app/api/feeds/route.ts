import { NextRequest, NextResponse } from 'next/server';
import { fetchAllFeeds } from '@/lib/feed-fetcher';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const refresh = request.nextUrl.searchParams.get('refresh') === 'true';
    const data = await fetchAllFeeds(refresh);

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, max-age=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('Feed fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feeds', message: (error as Error).message },
      { status: 500 }
    );
  }
}
