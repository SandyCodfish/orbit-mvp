import { z } from 'zod';

export const MatchScoreSchema = z.object({
  score: z.number().min(0).max(100),
  tier: z.enum(['PERFECT', 'STRONG', 'WARM', 'MILD', 'COLD']),
  breakdown: z.object({
    interestOverlap: z.number().min(0).max(1),
    intentMatch: z.number().min(0).max(1),
    vibeFit: z.number().min(0).max(1),
    proximityBoost: z.number().min(0).max(1).default(0),
  }),
  rationale: z.string().min(1).max(220),
});
export type ParsedScore = z.infer<typeof MatchScoreSchema>;
