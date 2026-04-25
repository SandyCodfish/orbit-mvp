export function MatchHaloLegend() {
  const TIERS = [
    { label: 'PERFECT 90+', color: '#39ff7a' },
    { label: 'STRONG 75+', color: '#7dfb6e' },
    { label: 'WARM 60+', color: '#c8e85b' },
  ];
  return (
    <div className="absolute top-3 right-3 bg-surface/90 border-[3px] border-ink p-2 flex flex-col gap-1">
      {TIERS.map(t => (
        <div key={t.label} className="flex items-center gap-2 t-label">
          <span className="w-3 h-3 border border-ink" style={{ background: t.color }} />
          {t.label}
        </div>
      ))}
    </div>
  );
}
