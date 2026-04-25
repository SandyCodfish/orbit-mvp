import { create } from 'zustand';
import type { User } from '../types/user';
import { writeUser, readUser, getSlot, scopedKey } from '../lib/slot';

interface UserState {
  slot: string;
  user: User | null;
  setUser: (u: User) => void;
  setVisible: (v: boolean) => void;
  resetForNewOnboarding: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  slot: getSlot(),
  user: readUser<User | null>(getSlot(), null),
  setUser: (u) => { writeUser(get().slot, u); set({ user: u }); },
  setVisible: (v) => {
    const u = get().user; if (!u) return;
    const next = { ...u, isVisible: v };
    writeUser(get().slot, next); set({ user: next });
  },
  resetForNewOnboarding: () => {
    localStorage.removeItem(scopedKey('orbit-user', get().slot));
    set({ user: null });
  },
}));
