import { Step } from './Step';

export function StepUniversity({ value, onChange, onBack, onNext }: { value: string; onChange: (v: string) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="Where'd you study?" cn="学校" hint="Optional — useful for alumni-vibe matching." canAdvance onBack={onBack} onNext={onNext}>
      <input
        type="text"
        maxLength={64}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block-flat w-full px-4 py-4 t-h2 outline-none"
        placeholder="Tsinghua · 清华"
      />
    </Step>
  );
}
