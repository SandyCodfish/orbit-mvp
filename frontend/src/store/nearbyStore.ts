import { create } from 'zustand';
import type { Villager } from '../types/villager';

interface NearbyState {
  villagers: Villager[];
  setVillagers: (vs: Villager[]) => void;
}
export const useNearbyStore = create<NearbyState>((set) => ({
  villagers: [],
  setVillagers: (vs) => set({ villagers: vs }),
}));
