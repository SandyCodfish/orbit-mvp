import { fireEvent, render, screen } from '@testing-library/react';
import { BottomNav } from '../BottomNav';

test('renders 4 tabs and fires onChange', () => {
  const onChange = vi.fn();
  render(<BottomNav active="map" onChange={onChange} />);
  expect(screen.getByRole('button', { name: /orbit/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /discover/i }));
  expect(onChange).toHaveBeenCalledWith('discover');
});
