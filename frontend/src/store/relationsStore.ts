import { create } from 'zustand';

interface Relation { metCount: number; hiCount: number; lastMetAt: number | null; }
interface RelationsState {
  relations: Record<string, Relation>;
  recordMet: (whoId: string) => void;
  recordHi: (whoId: string) => void;
}
export const useRelationsStore = create<RelationsState>((set, get) => ({
  relations: {},
  recordMet: (whoId) => {
    const cur = get().relations[whoId] ?? { metCount: 0, hiCount: 0, lastMetAt: null };
    set({ relations: { ...get().relations, [whoId]: { ...cur, metCount: cur.metCount + 1, lastMetAt: Date.now() } } });
  },
  recordHi: (whoId) => {
    const cur = get().relations[whoId] ?? { metCount: 0, hiCount: 0, lastMetAt: null };
    set({ relations: { ...get().relations, [whoId]: { ...cur, hiCount: cur.hiCount + 1 } } });
  },
}));
