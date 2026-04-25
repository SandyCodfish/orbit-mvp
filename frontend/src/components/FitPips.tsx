import { tierFor } from '../lib/matchTier';
export function FitPips({ score }: { score: number }) {
  const { pips, color } = tierFor(score);
  return (
    <span className="inline-flex gap-[3px]">
      {[0,1,2,3,4].map(i => (
        <span key={i} className="w-2 h-2 border border-ink" style={{ background: i < pips ? color : 'transparent' }} />
      ))}
    </span>
  );
}
