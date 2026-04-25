import { Step } from './Step';
import { HOBBIES } from '../../data/hobbies';

export function StepHobbies({ value, onChange, onBack, onNext }: { value: string[]; onChange: (v: string[]) => void; onBack: () => void; onNext: () => void }) {
  const toggle = (id: string) => {
    onChange(value.includes(id) ? value.filter(x => x !== id) : [...value, id]);
  };
  return (
    <Step title="What gets you out of bed?" cn="兴趣爱好" hint={`Pick at least 3 — currently ${value.length} selected.`} canAdvance={value.length >= 3} onBack={onBack} onNext={onNext}>
      <div className="flex flex-wrap gap-2">
        {HOBBIES.map(h => {
          const on = value.includes(h.id);
          return (
            <button
              key={h.id}
              onClick={() => toggle(h.id)}
              className={`t-label border-2 border-ink px-3 py-2 ${on ? 'bg-primary-fill' : 'bg-surface'}`}
            >
              <span className="mr-1">{h.emoji}</span>{h.en}
            </button>
          );
        })}
      </div>
    </Step>
  );
}
