import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Thread, Message } from '../types/message';
export function useThreads(userId: string) {
  return useQuery({
    queryKey: ['threads', userId],
    refetchInterval: 8_000,
    queryFn: () => api.get<{ threads: Thread[] }>(`/threads/${userId}`),
  });
}
export function useThreadDetail(userId: string, otherId: string | null) {
  return useQuery({
    queryKey: ['thread', userId, otherId],
    enabled: otherId != null,
    refetchInterval: 4_000,
    queryFn: () => api.get<{ threadId: string; messages: Message[] }>(`/threads/${userId}/${otherId}`),
  });
}
