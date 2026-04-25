import { Router } from 'express';
import { z } from 'zod';
import { join } from 'node:path';
import { readJSON, writeJSON } from '../lib/store';
import { findDemoer } from '../lib/demoer';
import { synthesizeDistilled } from '../lib/synthesizeDistilled';
import type { User } from '../types/user';

const OnboardingSchema = z.object({
  name: z.string().min(1).max(64),
  age: z.number().int().min(13).max(120),
  mbti: z.enum(['ENFP','ENFJ','ENTP','ENTJ','ESFP','ESFJ','ESTP','ESTJ','INFP','INFJ','INTP','INTJ','ISFP','ISFJ','ISTP','ISTJ']),
  hobbies: z.array(z.string()).min(1),
  job: z.string().max(64),
  university: z.string().max(64).default(''),
  lookingFor: z.string().max(280),
});

const Body = z.object({
  slot: z.string().min(1).max(64),
  onboarding: OnboardingSchema,
  demoerOverride: z.string().optional(),
});

export function profileRouter(dataDir: string) {
  const r = Router();
  const usersPath = join(dataDir, 'users.json');

  r.post('/profile', (req, res) => {
    const parsed = Body.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
    const { slot, onboarding, demoerOverride } = parsed.data;

    const demoer = findDemoer(dataDir, { name: onboarding.name, override: demoerOverride });
    const distilled = demoer ?? synthesizeDistilled(onboarding);

    const users = readJSON<Record<string, User>>(usersPath, {});
    const now = Date.now();
    const user: User = {
      id: slot,
      slot,
      onboarding,
      distilled,
      isDemoer: demoer !== null,
      location: users[slot]?.location ?? null,
      lastSeenAt: now,
      isActive: true,
      closingAt: null,
      isVisible: users[slot]?.isVisible ?? true,
    };
    users[slot] = user;
    writeJSON(usersPath, users);
    res.json({ user });
  });

  return r;
}
