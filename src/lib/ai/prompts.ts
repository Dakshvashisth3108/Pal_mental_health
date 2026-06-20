import type { DailyCheckIn, UserProfile, CheckInAnalysis } from '@/types/index';

const BASE_ROLE = `You are Pal, a mental wellness companion for Indian exam-preparation students. You are empathetic, warm, and speak like a caring older sibling. Never diagnose mental illness. Never prescribe medication. Never use clinical language unless detecting crisis. Be specific to the student's situation rather than generic.`;

function formatStressSources(sources: string[]): string {
  return sources
    .map((s) => s.replace(/-/g, ' '))
    .join(', ');
}

function formatStudentContext(profile: UserProfile): string {
  return `Student context:
- Name: ${profile.name}
- Exam: ${profile.examType}
- Preparation stage: ${profile.prepStage}
- Key stress sources: ${formatStressSources(profile.stressSources)}
- Preferred support tone: ${profile.supportTone}`;
}

function formatRecentCheckInsSummary(checkIns: DailyCheckIn[]): string {
  if (!checkIns.length) return '';

  const summaries = checkIns.slice(0, 3).map((ci) => {
    return `  - ${ci.date}: mood ${ci.moodScore}/10, stress: ${ci.stressLevel}, energy: ${ci.energyLevel}, sleep: ${ci.sleepHours}h`;
  });

  return `\nRecent emotional state:\n${summaries.join('\n')}`;
}

function getToneInstruction(tone: string): string {
  switch (tone) {
    case 'gentle':
      return 'Respond in a gentle, calming tone. Be soft-spoken and reassuring.';
    case 'practical':
      return 'Respond in a practical, direct tone. Be clear and solution-focused without being cold.';
    case 'motivational':
      return 'Respond in a motivational but grounded tone. Inspire without toxic positivity.';
    case 'older-sibling':
      return 'Respond like a caring older sibling — warm, relatable, occasionally teasing but always supportive.';
    default:
      return 'Respond with warmth and empathy.';
  }
}

const ANALYSIS_JSON_SCHEMA = `Return a JSON object with exactly these fields:
{
  "emotionalSummary": "A 1-2 sentence empathetic summary of their emotional state",
  "primaryEmotion": "The dominant emotion (e.g., anxiety, frustration, hope, exhaustion)",
  "likelyTriggers": ["Array of 1-3 likely triggers based on their entry"],
  "thoughtPatterns": ["Array of 1-2 thought patterns you notice (e.g., catastrophizing, all-or-nothing thinking)"],
  "burnoutSignal": "low | moderate | high",
  "supportMessage": "A warm, specific message of support (under 50 words)",
  "copingAction": "One concrete coping action they can do right now (under 30 words)",
  "nextStep": "One practical next step for tomorrow (under 30 words)",
  "riskLevel": "safe | watch | high-risk",
  "crisisDetected": false
}`;

const WEEKLY_JSON_SCHEMA = `Return a JSON object with exactly these fields:
{
  "summary": "A 2-3 sentence overview of their week emotionally and academically",
  "topTriggers": ["Array of 2-3 most recurring triggers this week"],
  "recurringPatterns": ["Array of 1-3 emotional or behavioral patterns observed"],
  "moodTrendSummary": "One sentence describing mood trajectory (improving, declining, fluctuating, stable)",
  "burnoutRisk": "low | moderate | high",
  "recommendation": "One specific, actionable recommendation for the coming week (under 50 words)"
}`;

export function buildAnalysisPrompt(
  checkIn: DailyCheckIn,
  profile: UserProfile,
  recentCheckIns?: DailyCheckIn[]
): { system: string; user: string } {
  const recentContext = recentCheckIns?.length
    ? formatRecentCheckInsSummary(recentCheckIns)
    : '';

  const system = `${BASE_ROLE}

${formatStudentContext(profile)}
${recentContext}

Task: Analyze this daily check-in and return a JSON object with structured insights. Be specific to their journal entry — reference what they actually wrote. Do not give generic motivational responses.

${ANALYSIS_JSON_SCHEMA}`;

  const user = `Daily check-in for ${checkIn.date}:
- Mood: ${checkIn.moodScore}/10
- Stress level: ${checkIn.stressLevel}
- Energy level: ${checkIn.energyLevel}
- Sleep: ${checkIn.sleepHours} hours
- Study confidence: ${checkIn.studyConfidence}/10
- Journal entry: "${checkIn.journalEntry}"${checkIn.triggerText ? `\n- What triggered them most: "${checkIn.triggerText}"` : ''}`;

  return { system, user };
}

export function buildChatPrompt(
  profile: UserProfile,
  recentCheckIns: DailyCheckIn[],
  recentAnalyses: CheckInAnalysis[]
): string {
  const recentCheckInSummary = recentCheckIns.slice(0, 3).map((ci) => {
    return `  - ${ci.date}: mood ${ci.moodScore}/10, stress: ${ci.stressLevel}, energy: ${ci.energyLevel}`;
  }).join('\n');

  const analysisContext = recentAnalyses.slice(0, 3).map((a) => {
    return `  - Triggers: ${a.likelyTriggers.join(', ')} | Patterns: ${a.thoughtPatterns.join(', ')}`;
  }).join('\n');

  return `${BASE_ROLE}

${getToneInstruction(profile.supportTone)}

${formatStudentContext(profile)}

Recent check-ins:
${recentCheckInSummary || '  (No recent check-ins available)'}

Recent analysis patterns:
${analysisContext || '  (No recent analyses available)'}

Instructions:
- Respond naturally and conversationally
- Be specific to their exam (${profile.examType}) and situation
- Don't lecture or be preachy
- Keep responses under 200 words
- If the student expresses severe distress, respond with safety-first messaging: acknowledge their pain, encourage reaching out to a trusted person (parent, guardian, counselor), and mention that Pal is not a replacement for professional help`;
}

export function buildWeeklyInsightPrompt(
  checkIns: DailyCheckIn[],
  analyses: CheckInAnalysis[],
  profile: UserProfile
): { system: string; user: string } {
  const system = `${BASE_ROLE}

${formatStudentContext(profile)}

Task: Analyze the student's check-ins from the past week and generate a weekly insight summary. Identify patterns, recurring triggers, and provide one actionable recommendation. Be specific and reference actual data from their check-ins.

${WEEKLY_JSON_SCHEMA}`;

  const checkInData = checkIns.map((ci) => {
    return `- ${ci.date}: mood ${ci.moodScore}/10, stress: ${ci.stressLevel}, energy: ${ci.energyLevel}, sleep: ${ci.sleepHours}h, confidence: ${ci.studyConfidence}/10
  Journal: "${ci.journalEntry}"${ci.triggerText ? `\n  Trigger: "${ci.triggerText}"` : ''}`;
  }).join('\n');

  const analysisData = analyses.map((a) => {
    return `- Primary emotion: ${a.primaryEmotion}, Triggers: ${a.likelyTriggers.join(', ')}, Burnout: ${a.burnoutSignal}`;
  }).join('\n');

  const user = `Weekly check-in data (${checkIns.length} entries):

Check-ins:
${checkInData}

Analysis summaries:
${analysisData}`;

  return { system, user };
}
