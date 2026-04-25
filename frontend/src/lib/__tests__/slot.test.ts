import { getSlot, scopedKey } from '../slot';

test('default slot when no ?user', () => {
  expect(getSlot('')).toBe('default');
});
test('reads ?user= query', () => {
  expect(getSlot('?user=alex')).toBe('alex');
});
test('scopedKey namespaces', () => {
  expect(scopedKey('orbit-user', 'alex')).toBe('orbit-user-alex');
});
