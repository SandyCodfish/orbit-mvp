import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Villager } from '../types/villager';

export function useNearby(args: { id: string; latitude: number | null; longitude: number | null }) {
  return useQuery({
    queryKey: ['nearby', args.id, args.latitude, args.longitude],
    enabled: args.latitude != null && args.longitude != null,
    refetchInterval: 8_000,
    queryFn: () => api.post<typeof args, { villagers: Villager[] }>('/nearby', args),
  });
}
