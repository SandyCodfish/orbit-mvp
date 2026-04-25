import { Step } from './Step';

export function StepJob({ value, onChange, onBack, onNext }: { value: string; onChange: (v: string) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="What do you do?" cn="职业" hint='Job, role, or "between things" — keep it real.' canAdvance={value.trim().length > 0} onBack={onBack} onNext={onNext}>
      <input
        autoFocus
        type="text"
        maxLength={64}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block-flat w-full px-4 py-4 t-h2 outline-none"
        placeholder="founder · biotech"
      />
    </Step>
  );
}
