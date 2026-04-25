import { Step } from './Step';
import { VoxelSlider } from '../../components/VoxelSlider';

export function StepAge({ value, onChange, onBack, onNext }: { value: number; onChange: (v: number) => void; onBack: () => void; onNext: () => void }) {
  return (
    <Step title="How old are you?" cn="多大了" canAdvance onBack={onBack} onNext={onNext}>
      <VoxelSlider min={16} max={60} value={value} onChange={onChange} />
    </Step>
  );
}
