import { PalError } from '@/types/errors';

const config = {
  apiKey: process.env.OPENROUTER_API_KEY || '',
  model: process.env.OPENROUTER_MODEL || 'google/gemini-2.0-flash-001',
  baseUrl: 'https://openrouter.ai/api/v1/chat/completions',
  maxRetries: 1,
  retryDelay: 1000,
};

export interface OpenRouterMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface OpenRouterRequest {
  model: string;
  messages: OpenRouterMessage[];
  temperature?: number;
  max_tokens?: number;
  response_format?: { type: 'json_object' };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRetryableStatus(status: number): boolean {
  return status === 429 || (status >= 500 && status < 600);
}

export async function callOpenRouter(
  messages: OpenRouterMessage[],
  options?: {
    temperature?: number;
    maxTokens?: number;
    jsonMode?: boolean;
  }
): Promise<string> {
  const requestBody: OpenRouterRequest = {
    model: config.model,
    messages,
    temperature: options?.temperature ?? 0.7,
    max_tokens: options?.maxTokens ?? 2000,
  };

  if (options?.jsonMode) {
    requestBody.response_format = { type: 'json_object' };
  }

  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    if (attempt > 0) {
      await delay(config.retryDelay);
    }

    try {
      const response = await fetch(config.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://pal-wellness.app',
          'X-Title': 'Pal Mental Wellness Companion',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        if (isRetryableStatus(response.status) && attempt < config.maxRetries) {
          lastError = new Error(`OpenRouter returned status ${response.status}`);
          continue;
        }

        if (response.status === 429) {
          throw new PalError(
            `OpenRouter rate limited: ${response.status}`,
            'RATE_LIMITED',
            'Pal needs a brief rest. Try again in a minute.',
            true
          );
        }

        throw new PalError(
          `OpenRouter request failed with status ${response.status}`,
          'AI_UNAVAILABLE',
          'Pal is having trouble connecting. Your data has been saved.',
          true
        );
      }

      const data = await response.json();
      const content = data?.choices?.[0]?.message?.content;

      if (!content) {
        throw new PalError(
          'OpenRouter returned empty response content',
          'PARSE_ERROR',
          'Pal received an unexpected response. Please try again.',
          true
        );
      }

      return content;
    } catch (error) {
      if (error instanceof PalError) {
        throw error;
      }

      lastError = error instanceof Error ? error : new Error(String(error));

      if (attempt < config.maxRetries) {
        continue;
      }
    }
  }

  throw new PalError(
    `OpenRouter request failed after retries: ${lastError?.message}`,
    'NETWORK_ERROR',
    'Check your internet connection and try again.',
    true
  );
}
