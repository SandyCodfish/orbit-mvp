import { ReactNode } from 'react';
import { Button } from '../../components/Button';

export function Step({
  title, cn, hint, children, canAdvance, onBack, onNext, nextLabel = 'NEXT',
}: {
  title: string; cn?: string; hint?: string; children: ReactNode;
  canAdvance: boolean; onBack?: () => void; onNext: () => void; nextLabel?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-surface px-5 pt-12 pb-8">
      <div className="flex-1">
        <h2 className="t-h1">{title}</h2>
        {cn && <p className="t-body text-ink/60 mt-1">{cn}</p>}
        {hint && <p className="t-body-sm text-ink/70 mt-3">{hint}</p>}
        <div className="mt-8">{children}</div>
      </div>
      <div className="flex gap-3">
        {onBack && <Button variant="ghost" onClick={onBack}>BACK</Button>}
        <Button variant="primary-fill" full disabled={!canAdvance} onClick={onNext}>{nextLabel}</Button>
      </div>
    </div>
  );
}
