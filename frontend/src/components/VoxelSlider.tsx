export function VoxelSlider({
  min,
  max,
  value,
  onChange,
}: {
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="w-full">
      <div className="flex justify-center mb-3">
        <span className="t-h1 tabular-nums">{value}</span>
      </div>
      <div className="relative h-6 border-[3px] border-ink bg-surface-3">
        <div className="absolute inset-y-0 left-0 bg-primary-fill" style={{ width: `${pct}%` }} />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-6 h-8 border-[3px] border-ink bg-primary shadow-block"
          style={{ left: `calc(${pct}% - 12px)` }}
        />
        <input
          type="range"
          role="slider"
          min={min}
          max={max}
          value={value}
          onChange={(e) => {
            const v = Math.max(min, Math.min(max, Number(e.target.value)));
            onChange(v);
          }}
          className="absolute inset-0 w-full opacity-0 cursor-pointer"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
        />
      </div>
      <div className="flex justify-between t-label mt-2 text-ink/60">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}
