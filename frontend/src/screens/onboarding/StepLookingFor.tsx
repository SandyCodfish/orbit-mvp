import { Step } from './Step';

const EXAMPLES = [
  'a cofounder for a biotech idea',
  'someone to climb with this weekend',
  'a girl to go to brunch with',
  'a quiet bookshop friend',
  'a VC who gets early-stage hardware',
];

export function StepLookingFor({ value, onChange, onBack, onNext }: { value: string; onChange: (v: string) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="Who are you looking for?" cn="想找什么样的人" hint="Free-form. The more specific, the better the match." canAdvance={value.trim().length > 0} onBack={onBack} onNext={onNext} nextLabel="ENTER ORBIT">
      <textarea
        autoFocus
        maxLength={280}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="block-flat w-full px-4 py-3 t-body outline-none resize-none"
        placeholder={EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)]}
      />
      <ul className="mt-4 space-y-1 t-body-sm text-ink/60">
        {EXAMPLES.slice(0, 3).map(e => <li key={e}>· {e}</li>)}
      </ul>
    </Step>
  );
}
