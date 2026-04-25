import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
export function useReceived(userId: string) {
  return useQuery({
    queryKey: ['received', userId],
    refetchInterval: 8_000,
    queryFn: () => api.get<{ received: Array<{ id:string; fromId:string; fromDisplayName:string; type:'wave'|'smile'|'coffee'; sentAt:number }> }>(`/received-interactions/${userId}`),
  });
}
