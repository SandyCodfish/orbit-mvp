import { create } from 'zustand';

// Defined inline here for Phase-2/Phase-5 race-tolerance. BottomNav.tsx imports from this file
// (or re-exports a matching type). Both must keep identical members per the plan.
export type TabId = 'map' | 'discover' | 'messages' | 'you';

interface UIState {
  tab: TabId;
  setTab: (t: TabId) => void;
  villagerSheetId: string | null;
  setVillagerSheetId: (id: string | null) => void;
  proximityDismissed: boolean;
  dismissProximity: () => void;
}
export const useUIStore = create<UIState>((set) => ({
  tab: 'map', setTab: (t) => set({ tab: t }),
  villagerSheetId: null, setVillagerSheetId: (id) => set({ villagerSheetId: id }),
  proximityDismissed: false, dismissProximity: () => set({ proximityDismissed: true }),
}));
