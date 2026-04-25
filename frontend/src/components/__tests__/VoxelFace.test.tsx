import { render } from '@testing-library/react';
import { VoxelFace } from '../VoxelFace';

test('renders a 12x12 grid (144 cells)', () => {
  const { container } = render(<VoxelFace pattern="mira" size={48} />);
  const cells = container.querySelectorAll('[data-cell]');
  expect(cells).toHaveLength(144);
});
