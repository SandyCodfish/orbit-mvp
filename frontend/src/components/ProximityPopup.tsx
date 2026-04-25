import type { Villager } from '../types/villager';
import { Button } from './Button';
import { Chip } from './Chip';
import { HaloAvatar } from './HaloAvatar';

export function ProximityPopup({ v, onWave, onDismiss }: { v: Villager; onWave: () => void; onDismiss: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40">
      <div className="w-[390px] bg-surface border-t-[4px] border-ink p-5 pb-8 flex flex-col gap-3 shadow-block-lg">
        <div className="flex items-center gap-3">
          <HaloAvatar pattern={v.voxelPattern} score={v.match.score} />
          <div>
            <div className="t-label text-primary">PROXIMITY · {Math.round(v.distance)}m</div>
            <div className="t-h2">{v.displayName}</div>
            <div className="t-body-sm text-ink/70">{v.vibe}</div>
          </div>
        </div>
        <div className="t-body-sm border-l-[3px] border-primary pl-3 italic">{v.match.rationale}</div>
        <div className="flex flex-wrap gap-1">
          {v.interestTags.slice(0,4).map(t => <Chip key={t} variant="fill">{t}</Chip>)}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onDismiss}>NOT NOW</Button>
          <Button variant="primary-fill" full onClick={onWave}>WAVE HELLO · 打招呼</Button>
        </div>
      </div>
    </div>
  );
}
