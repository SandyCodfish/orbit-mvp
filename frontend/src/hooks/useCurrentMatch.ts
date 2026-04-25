import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
export function useCurrentMatch(userId: string) {
  return useQuery({
    queryKey: ['current-match', userId],
    refetchInterval: 6_000,
    queryFn: () => api.get<{ hasMatch: boolean; match?: { id:string; otherUser: { id:string; displayName:string; mbti:string; location:{latitude:number;longitude:number}|null } | null; distance: number | null } }>(`/current-match/${userId}`),
  });
}
