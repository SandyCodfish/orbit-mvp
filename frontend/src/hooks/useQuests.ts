import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Quest } from '../types/quest';
export function useQuests() {
  return useQuery({
    queryKey: ['quests'],
    refetchInterval: 12_000,
    queryFn: () => api.get<{ quests: Quest[] }>('/quests'),
  });
}
