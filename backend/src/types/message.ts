// frontend/src/types/message.ts AND backend/src/types/message.ts

export type SystemEventKind = 'TEAM_FORMED' | 'NUDGE_RECEIVED' | 'SLOT_REQUEST' | 'TEAM_DISBANDED' | 'MEETING_COMPLETED';

export interface Message {
  id: string;
  threadId: string;
  fromUserId: string;        // 'system' for system events
  body: string;
  systemKind?: SystemEventKind;
  systemMeta?: Record<string, string>;
  sentAt: number;
}

export interface Thread {
  id: string;                // sortedJoin(userIdA, userIdB) or 'system:<userId>'
  participantIds: string[];  // [a, b] OR ['system', userId]
  isSystem: boolean;
  lastMessage: Message | null;
  unreadCountByUser: Record<string, number>;
}
