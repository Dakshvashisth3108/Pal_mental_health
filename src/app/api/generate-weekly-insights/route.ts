import { NextResponse } from 'next/server';
import { callOpenRouter } from '@/lib/ai/openrouter';
import { buildWeeklyInsightPrompt } from '@/lib/ai/prompts';
import { parseWeeklyResponse } from '@/lib/ai/parsers';
import { generateId } from '@/lib/utils/mood';
import { PalError } from '@/types/errors';
import type { WeeklyInsightsRequest } from '@/types/api';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WeeklyInsightsRequest;

    // Validate checkIns array has at least 3 entries
    if (!body.checkIns || body.checkIns.length < 3) {
      return NextResponse.json(
        { error: 'At least 3 check-ins are required for weekly insights', code: 'INVALID_INPUT' },
        { status: 400 }
      );
    }

    // Build prompt and call AI
    const { system, user } = buildWeeklyInsightPrompt(
      body.checkIns,
      body.analyses || [],
      body.profile
    );

    const response = await callOpenRouter(
      [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      { jsonMode: true }
    );

    // Parse the AI response
    const insight = parseWeeklyResponse(response);

    // Set ID and calculate weekRange from first and last check-in dates
    insight.id = generateId();

    const sortedDates = body.checkIns
      .map((ci) => ci.date)
      .sort();
    const firstDate = sortedDates[0];
    const lastDate = sortedDates[sortedDates.length - 1];
    insight.weekRange = `${firstDate} to ${lastDate}`;

    return NextResponse.json({ insight }, { status: 200 });
  } catch (error) {
    if (error instanceof PalError) {
      return NextResponse.json(
        { error: error.userMessage, code: error.code },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Something went wrong', code: 'AI_UNAVAILABLE' },
      { status: 500 }
    );
  }
}
