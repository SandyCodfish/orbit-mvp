import type { Villager } from '../types/villager';
import { HaloAvatar } from './HaloAvatar';
import { tierFor } from '../lib/matchTier';

export function MapVillager({ v, top, left, onClick, featured = false }: { v: Villager; top: number; left: number; onClick: () => void; featured?: boolean }) {
  const t = tierFor(v.match.score);
  return (
    <button
      onClick={onClick}
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${featured ? 'animate-bob' : ''}`}
      style={{ top: `${top}%`, left: `${left}%` }}
    >
      <HaloAvatar pattern={v.voxelPattern} score={v.match.score} metCount={v.metCount} />
      <div className="mt-1 flex flex-col items-center gap-1">
        <span className="t-label" style={{ color: t.color }}>{Math.round(v.distance)}m</span>
        {v.isAmbient && <span className="t-label bg-secondary-fill border-2 border-ink px-1">AMBIENT</span>}
      </div>
    </button>
  );
}
