import { Step } from './Step';
import { MBTI_TYPES } from '../../data/mbti';
import type { MbtiType } from '../../types/user';

export function StepMbti({ value, onChange, onBack, onNext }: { value: MbtiType; onChange: (m: MbtiType) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="Pick your MBTI" cn="MBTI 类型" hint="If you don't know, take 2 minutes at 16personalities — it shapes your match score." canAdvance onBack={onBack} onNext={onNext}>
      <div className="grid grid-cols-4 gap-2">
        {MBTI_TYPES.map(t => (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`t-h3 py-4 border-[3px] border-ink shadow-block ${value === t ? 'bg-primary text-surface' : 'bg-surface'}`}
          >
            {t}
          </button>
        ))}
      </div>
    </Step>
  );
}
