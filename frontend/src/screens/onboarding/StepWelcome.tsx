import { Button } from '../../components/Button';

export function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface px-5 pt-16 pb-8">
      <div className="flex-1 flex flex-col justify-center items-center text-center gap-6">
        <div className="t-label text-ink/60">WELCOME · ORBIT · 你好</div>
        <h1 className="t-h1 text-center">A small map of who's near you, who you'd vibe with.</h1>
        <p className="t-body text-ink/70">Eight quick steps to set the orbit. No phone number, no email, no spam.</p>
      </div>
      <Button variant="primary" full onClick={onNext}>BEGIN</Button>
    </div>
  );
}
