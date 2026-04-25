import { fireEvent, render, screen } from '@testing-library/react';
import { VoxelSlider } from '../VoxelSlider';

test('renders current value above track and clamps to min/max', () => {
  const onChange = vi.fn();
  render(<VoxelSlider min={16} max={60} value={22} onChange={onChange} />);
  expect(screen.getByText('22')).toBeInTheDocument();
  const input = screen.getByRole('slider');
  fireEvent.change(input, { target: { value: '999' } });
  expect(onChange).toHaveBeenCalledWith(60);
});
