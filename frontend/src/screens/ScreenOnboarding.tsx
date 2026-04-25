import { useState } from 'react';
import type { OnboardingData } from '../types/user';
import { StepWelcome } from './onboarding/StepWelcome';
import { StepName } from './onboarding/StepName';
import { StepAge } from './onboarding/StepAge';
import { StepMbti } from './onboarding/StepMbti';
import { StepHobbies } from './onboarding/StepHobbies';
import { StepJob } from './onboarding/StepJob';
import { StepUniversity } from './onboarding/StepUniversity';
import { StepLookingFor } from './onboarding/StepLookingFor';

const EMPTY: OnboardingData = {
  name: '', age: 22, mbti: 'INFP', hobbies: [], job: '', university: '', lookingFor: '',
};

export function ScreenOnboarding({ onDone, initialStep = 0 }: { onDone: (o: OnboardingData) => void; initialStep?: number }) {
  const [step, setStep] = useState(initialStep);
  const [data, setData] = useState<OnboardingData>(EMPTY);

  const back = () => setStep(s => Math.max(0, s - 1));
  const next = () => setStep(s => s + 1);
  const set = <K extends keyof OnboardingData>(k: K, v: OnboardingData[K]) => setData(d => ({ ...d, [k]: v }));

  switch (step) {
    case 0: return <StepWelcome onNext={next} />;
    case 1: return <StepName value={data.name} onChange={(v) => set('name', v)} onBack={back} onNext={next} />;
    case 2: return <StepAge value={data.age} onChange={(v) => set('age', v)} onBack={back} onNext={next} />;
    case 3: return <StepMbti value={data.mbti} onChange={(v) => set('mbti', v)} onBack={back} onNext={next} />;
    case 4: return <StepHobbies value={data.hobbies} onChange={(v) => set('hobbies', v)} onBack={back} onNext={next} />;
    case 5: return <StepJob value={data.job} onChange={(v) => set('job', v)} onBack={back} onNext={next} />;
    case 6: return <StepUniversity value={data.university} onChange={(v) => set('university', v)} onBack={back} onNext={next} />;
    case 7: return <StepLookingFor value={data.lookingFor} onChange={(v) => set('lookingFor', v)} onBack={back} onNext={() => onDone(data)} />;
    default: return null;
  }
}
