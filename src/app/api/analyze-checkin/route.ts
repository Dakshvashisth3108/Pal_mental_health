import { NextResponse } from 'next/server';
import { callOpenRouter } from '@/lib/ai/openrouter';
import { buildAnalysisPrompt } from '@/lib/ai/prompts';
import { parseAnalysisResponse } from '@/lib/ai/parsers';
import { detectCrisis } from '@/lib/utils/crisis-detector';
import { generateId } from '@/lib/utils/mood';
import { PalError } from '@/types/errors';
import type { DailyCheckIn, UserProfile } from '@/types/index';
import type { AnalyzeCheckInRequest } from '@/types/api';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AnalyzeCheckInRequest;

    // Validate required fields
    if (!body.checkIn?.journalEntry || !body.checkIn?.moodScore || !body.profile?.name) {
      return NextResponse.json(
        { error: 'Missing required fields', code: 'INVALID_INPUT' },
        { status: 400 }
      );
    }

    // Create a DailyCheckIn object from the request data
    const checkIn: DailyCheckIn = {
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      moodScore: body.checkIn.moodScore,
      stressLevel: body.checkIn.stressLevel as DailyCheckIn['stressLevel'],
      energyLevel: body.checkIn.energyLevel as DailyCheckIn['energyLevel'],
      sleepHours: body.checkIn.sleepHours,
      studyConfidence: body.checkIn.studyConfidence,
      journalEntry: body.checkIn.journalEntry,
      triggerText: body.checkIn.triggerText,
      createdAt: new Date().toISOString(),
    };

    // Build the profile object
    const profile: UserProfile = {
      id: generateId(),
      name: body.profile.name,
      examType: body.profile.examType as UserProfile['examType'],
      prepStage: body.profile.prepStage as UserProfile['prepStage'],
      stressSources: body.profile.stressSources as UserProfile['stressSources'],
      supportTone: body.profile.supportTone as UserProfile['supportTone'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Build prompt and call AI
    const { system, user } = buildAnalysisPrompt(checkIn, profile, body.recentCheckIns);
    const response = await callOpenRouter(
      [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      { jsonMode: true }
    );

    // Parse the AI response
    const analysis = parseAnalysisResponse(response);

    // Run crisis detection on journal entry
    const crisisResult = detectCrisis(checkIn.journalEntry);
    if (crisisResult.severity === 'severe') {
      analysis.riskLevel = 'high-risk';
      analysis.crisisDetected = true;
    }

    // Set IDs
    analysis.id = generateId();
    analysis.checkInId = checkIn.id;

    return NextResponse.json({ analysis }, { status: 200 });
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
