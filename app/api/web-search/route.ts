import { NextRequest } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const { query } = await request.json();
  const apiKey = process.env.SERPER_API_KEY;

  if (!apiKey) {
    return new Response('Missing SERPER_API_KEY', { status: 400 });
  }

  const response = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-KEY': apiKey
    },
    body: JSON.stringify({ q: query })
  });

  if (!response.ok) {
    const error = await response.text();
    return new Response(error, { status: 500 });
  }

  const data = await response.json();
  return Response.json({ results: data?.organic ?? [] });
}
