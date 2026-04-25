import { render, screen } from '@testing-library/react';
import { HaloAvatar } from '../HaloAvatar';

test('renders pattern + match tier label hidden visually', () => {
  const { container } = render(<HaloAvatar pattern="mira" score={94} metCount={2} />);
  // halo wrapper has aria-label including PERFECT
  expect(container.querySelector('[data-tier="PERFECT"]')).toBeInTheDocument();
  expect(screen.getByText(/MET ×2/i)).toBeInTheDocument();
});
