import { Step } from './Step';

export function StepName({ value, onChange, onBack, onNext }: { value: string; onChange: (v: string) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="What's your name?" cn="你叫什么" hint="Stage names welcome — others will see this." canAdvance={value.trim().length > 0} onBack={onBack} onNext={onNext}>
      <input
        autoFocus
        type="text"
        maxLength={32}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block-flat w-full px-4 py-4 t-h2 outline-none"
        placeholder="Alex"
      />
    </Step>
  );
}
