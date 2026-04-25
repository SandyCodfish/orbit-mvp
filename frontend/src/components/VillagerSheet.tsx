import type { Villager } from '../types/villager';
import { Button } from './Button';
import { Chip } from './Chip';
import { HaloAvatar } from './HaloAvatar';
import { FitPips } from './FitPips';

export function VillagerSheet({ v, onClose, onSendWave, onSendCoffee }: { v: Villager; onClose: () => void; onSendWave: () => void; onSendCoffee: () => void }) {
  const b = v.match.breakdown;
  const bars = [
    { label: 'Interests', value: b.interestOverlap },
    { label: 'Intent',    value: b.intentMatch },
    { label: 'Vibe',      value: b.vibeFit },
    { label: 'Proximity', value: b.proximityBoost },
  ];
  return (
    <div className="fixed inset-0 z-40 flex items-end bg-ink/40" onClick={onClose}>
      <div className="w-[390px] mx-auto bg-surface border-t-[4px] border-ink p-5 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 mb-3">
          <HaloAvatar pattern={v.voxelPattern} score={v.match.score} />
          <div className="flex-1">
            <div className="t-h2">{v.displayName}</div>
            <div className="t-body-sm text-ink/70">{v.vibe}</div>
            <div className="mt-1 flex items-center gap-2"><FitPips score={v.match.score} /> <span className="t-label">{v.match.tier}</span></div>
          </div>
        </div>
        <p className="t-body italic mb-4">"{v.match.rationale}"</p>
        <div className="space-y-2 mb-4">
          {bars.map(b => (
            <div key={b.label}>
              <div className="flex justify-between t-label"><span>{b.label}</span><span>{Math.round(b.value*100)}%</span></div>
              <div className="h-3 border-2 border-ink bg-surface-3"><div className="h-full bg-primary-fill" style={{ width: `${Math.round(b.value*100)}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-1 mb-4">
          {v.interestTags.map(t => <Chip key={t} variant="fill">{t}</Chip>)}
          {v.lookingForSignals.map(t => <Chip key={t} variant="accent">looking: {t}</Chip>)}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="primary-fill" onClick={onSendWave}>WAVE</Button>
          <Button variant="primary" onClick={onSendCoffee}>COFFEE INVITE</Button>
        </div>
        <button onClick={onClose} className="mt-3 t-label w-full text-ink/60">CLOSE</button>
      </div>
    </div>
  );
}
