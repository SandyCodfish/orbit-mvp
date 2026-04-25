import { VoxelFace } from '../../components/VoxelFace';
import { Chip } from '../../components/Chip';
import { pickVoxelPattern } from '../../data/voxelPatterns';
import type { User } from '../../types/user';

const MATERIALS = ['stone', 'crystal', 'copper', 'obsidian', 'sap', 'bone', 'iron', 'jade'];

export function HeroCard({ user, level, xp, xpToNext }: { user: User; level: number; xp: number; xpToNext: number }) {
  const material = MATERIALS[(user.id.charCodeAt(0) || 0) % MATERIALS.length];
  return (
    <div className="block p-4 mx-4 mt-4">
      <div className="flex gap-3 items-start">
        <VoxelFace pattern={pickVoxelPattern(user.id)} size={64} />
        <div className="flex-1">
          <div className="t-h2">{user.distilled.displayName}</div>
          <div className="t-body-sm text-ink/60">{user.onboarding.job}{user.onboarding.university ? ` · ${user.onboarding.university}` : ''}</div>
          <div className="mt-2 flex flex-wrap gap-1">
            <Chip variant="fill">{user.onboarding.mbti}</Chip>
            <Chip variant="accent">LV {level}</Chip>
            <Chip variant="secondary">material: {material}</Chip>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <div className="flex justify-between t-label"><span>XP</span><span>{xp}/{xpToNext}</span></div>
        <div className="h-3 border-2 border-ink bg-surface-3"><div className="h-full bg-primary-fill" style={{ width: `${Math.min(100, (xp / xpToNext) * 100)}%` }} /></div>
      </div>
    </div>
  );
}
