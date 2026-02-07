import { NextRequest } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';

const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { messages, userProfile, memory } = body;

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return new Response('Missing OPENAI_API_KEY', { status: 400 });
  }

  const personalityPath = path.join(process.cwd(), 'lib', 'personality.json');
  const personality = JSON.parse(await readFile(personalityPath, 'utf-8'));

  const systemPrompt = `You are ${personality.name}, an AI personal assistant.\nTone: ${personality.tone}.\nUser: ${userProfile?.name ?? 'Commander'}.\nPreferences: ${JSON.stringify(userProfile?.preferences ?? {})}.\nMemory: ${JSON.stringify(memory ?? [])}.\nKeep replies helpful, concise, and proactive.`;

  const response = await fetch(OPENAI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
      stream: true,
      temperature: 0.4
    })
  });

  if (!response.ok || !response.body) {
    const errorText = await response.text();
    return new Response(errorText || 'OpenAI request failed', { status: 500 });
  }

  return new Response(response.body, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive'
    }
  });
}
