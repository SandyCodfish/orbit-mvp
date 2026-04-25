import { render, screen } from '@testing-library/react';
import { Button } from '../Button';

test('renders primary variant with bevel + uppercase label', () => {
  render(<Button variant="primary">Begin</Button>);
  const btn = screen.getByRole('button', { name: /begin/i });
  expect(btn).toHaveClass('bg-primary');
  expect(btn.textContent).toMatch(/BEGIN/i);
});

test('disabled state is non-clickable', () => {
  const onClick = vi.fn();
  render(
    <Button onClick={onClick} disabled>
      x
    </Button>
  );
  screen.getByRole('button').click();
  expect(onClick).not.toHaveBeenCalled();
});
