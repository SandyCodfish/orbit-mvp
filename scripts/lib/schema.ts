import { z } from 'zod';

export const DistilledProfileSchema = z.object({
  source: z.enum(['rednote', 'wechat_self', 'synthesized_onboarding']),
  sourceUserId: z.string().nullable(),
  displayName: z.string(),
  bioSummary: z.string(),
  interests: z
    .array(
      z.object({
        tag: z.string(),
        cn: z.string().optional(),
        evidence: z.string(),
        weight: z.number().min(0).max(1),
      }),
    )
    .min(1)
    .max(15),
  vibe: z.string().max(160),
  lookingForSignals: z.array(z.string()).min(1).max(8),
  locationAnchors: z.array(z.string()).max(10),
  languageRegister: z.string().max(80),
  distilledAt: z.string(),
});
export type DistilledProfile = z.infer<typeof DistilledProfileSchema>;

export const RednoteProfileSchema = z.object({
  source_user_id: z.string(),
  display_name: z.string(),
  bio: z.string().nullable().default(''),
  ip_city: z.string().nullable().optional(),
  posts: z
    .array(
      z.object({
        id: z.string(),
        caption: z.string().nullable().default(''),
        hashtags: z.array(z.string()).default([]),
        location: z
          .object({
            poi_id: z.string(),
            poi_name: z.string(),
            lat: z.number().optional(),
            lng: z.number().optional(),
          })
          .nullable()
          .optional(),
        timestamp: z.string().optional(),
        like_count: z.number().optional(),
        comment_count: z.number().optional(),
      }),
    )
    .default([]),
});
export type RednoteProfile = z.infer<typeof RednoteProfileSchema>;
