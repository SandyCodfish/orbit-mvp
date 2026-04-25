import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ScreenMap } from '../ScreenMap';
import { useUserStore } from '../../store/userStore';

beforeEach(() => {
  useUserStore.setState({
    slot: 'A',
    user: {
      id: 'A', slot: 'A',
      onboarding: { name:'Alex', age:22, mbti:'INFP', hobbies:['specialty-coffee'], job:'founder', university:'', lookingFor:'cofounder' },
      distilled: { source:'synthesized_onboarding', sourceUserId:null, displayName:'Alex', bioSummary:'', interests:[], vibe:'', lookingForSignals:[], locationAnchors:[], languageRegister:'en', distilledAt:'' },
      isDemoer:false, location:{ latitude:39.937, longitude:116.453 }, lastSeenAt: Date.now(), isActive:true, closingAt:null, isVisible:true,
    },
  });
});

test('renders TopBar + grid + legend without crashing', () => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(<QueryClientProvider client={qc}><ScreenMap /></QueryClientProvider>);
  expect(screen.getByText(/ORBIT/)).toBeInTheDocument();
  expect(screen.getByText(/PERFECT/)).toBeInTheDocument();
});
