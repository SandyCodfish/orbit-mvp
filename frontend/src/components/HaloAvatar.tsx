import { tierFor } from '../lib/matchTier';
import { VoxelFace } from './VoxelFace';

export function HaloAvatar({ pattern, score, metCount = 0, size = 56 }: { pattern: string; score: number; metCount?: number; size?: number }) {
  const t = tierFor(score);
  const ringSize = size + 14;
  return (
    <div className="relative" style={{ width: ringSize, height: ringSize }}>
      <div
        data-tier={t.label}
        className={`absolute inset-0 rounded-md border-[3px] border-ink ${t.glow ? 'animate-halo-glow' : ''}`}
        style={{ background: t.color, boxShadow: t.glow ? `0 0 18px ${t.color}` : 'none' }}
        aria-label={`match ${t.label}`}
      />
      <div className="absolute inset-[7px] bg-surface border-[3px] border-ink overflow-hidden">
        <VoxelFace pattern={pattern} size={size - 6} />
      </div>
      {metCount > 0 && (
        <span className="absolute -bottom-2 -right-2 t-label bg-accent text-ink border-2 border-ink px-1 py-0.5">
          MET ×{metCount}
        </span>
      )}
    </div>
  );
}
