import { NextResponse } from 'next/server';
import { callOpenRouter, OpenRouterMessage } from '@/lib/ai/openrouter';
import { buildChatPrompt } from '@/lib/ai/prompts';
import { detectCrisis } from '@/lib/utils/crisis-detector';
import { PalError } from '@/types/errors';
import type { ChatRequest } from '@/types/api';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ChatRequest;

    // Validate message is non-empty
    if (!body.message?.trim()) {
      return NextResponse.json(
        { error: 'Message is required', code: 'INVALID_INPUT' },
        { status: 400 }
      );
    }

    // Run crisis detection on user message
    const crisisResult = detectCrisis(body.message);

    // Build system prompt
    let systemPrompt = buildChatPrompt(
      body.context.profile,
      body.context.recentCheckIns || [],
      body.context.recentAnalyses || []
    );

    // If crisis detected (severe): prepend crisis-aware instruction
    if (crisisResult.detected && crisisResult.severity === 'severe') {
      systemPrompt = `CRITICAL: The student may be in crisis. Prioritize their safety. Acknowledge their pain, encourage reaching out to a trusted adult (parent, teacher, counselor), and mention helpline numbers (iCall: 9152987821, Vandrevala Foundation: 1860-2662-345). Do NOT minimize their feelings. Do NOT give generic advice.\n\n${systemPrompt}`;
    }

    // Construct messages array: system prompt + chat history (last 20) + user message
    const messages: OpenRouterMessage[] = [
      { role: 'system', content: systemPrompt },
    ];

    // Add chat history (last 20 messages)
    const chatHistory = body.context.chatHistory || [];
    const recentHistory = chatHistory.slice(-20);
    for (const msg of recentHistory) {
      if (msg.role === 'user' || msg.role === 'assistant') {
        messages.push({ role: msg.role, content: msg.content });
      }
    }

    // Add the current user message
    messages.push({ role: 'user', content: body.message });

    // Call OpenRouter
    const response = await callOpenRouter(messages, { temperature: 0.7 });

    return NextResponse.json({
      reply: response,
      crisisDetected: crisisResult.detected && crisisResult.severity === 'severe',
    });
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
