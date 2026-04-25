import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ScreenOnboarding } from '../ScreenOnboarding';

const wrap = (ui: React.ReactNode) => {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={qc}>{ui}</QueryClientProvider>);
};

test('starts on Welcome → advances to Name', () => {
  wrap(<ScreenOnboarding onDone={() => {}} />);
  expect(screen.getByText(/WELCOME/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /BEGIN/i }));
  expect(screen.getByText(/your name/i)).toBeInTheDocument();
});

test('age slider updates the displayed number', () => {
  wrap(<ScreenOnboarding onDone={() => {}} initialStep={2} />);
  const slider = screen.getByRole('slider');
  fireEvent.change(slider, { target: { value: '27' } });
  expect(screen.getByText('27')).toBeInTheDocument();
});
