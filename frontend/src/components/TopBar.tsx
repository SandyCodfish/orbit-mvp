import { Eye, EyeOff } from 'lucide-react';

export function TopBar({
  title,
  cn,
  isVisible,
  onToggleVisible,
}: {
  title: string;
  cn?: string;
  isVisible: boolean;
  onToggleVisible: () => void;
}) {
  return (
    <header className="px-4 pt-3 pb-2 flex items-end justify-between border-b-[3px] border-ink bg-surface">
      <div>
        <h1 className="t-h2">{title}</h1>
        {cn && <p className="t-body-sm text-ink/60">{cn}</p>}
      </div>
      <button
        onClick={onToggleVisible}
        aria-label={isVisible ? 'go dark' : 'become visible'}
        className="t-label border-2 border-ink px-2 py-1 flex items-center gap-1"
      >
        {isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
        {isVisible ? 'VISIBLE' : 'HIDDEN'}
      </button>
    </header>
  );
}
