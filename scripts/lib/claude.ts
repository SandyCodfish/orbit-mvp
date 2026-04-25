import Anthropic from '@anthropic-ai/sdk';

export interface AnthropicLike {
  messages: {
    create: (req: any) => Promise<{ content: Array<{ type: 'text'; text: string }> }>;
  };
}

let _override: AnthropicLike | null = null;
export function __setAnthropicForTests(client: AnthropicLike | null) {
  _override = client;
}

export function getClient(): AnthropicLike {
  if (_override) return _override;
  return new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY }) as unknown as AnthropicLike;
}

export const MODEL = 'claude-sonnet-4-6';
export const MAX_TOKENS = 1200;
