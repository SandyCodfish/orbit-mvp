import { HOBBIES, type Hobby } from './hobbies';
export const HOBBIES_BY_ID: Record<string, Hobby> = Object.fromEntries(HOBBIES.map(h => [h.id, h]));
