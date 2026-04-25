// frontend/src/types/quest.ts AND backend/src/types/quest.ts

export type QuestSlotKind = 'COFFEE' | 'FOOD' | 'WALK' | 'STUDY' | 'CLIMB';
export type SlotRequestStatus = 'requested' | 'accepted' | 'declined';

export interface SlotRequest {
  questId: string;
  fromUserId: string;
  status: SlotRequestStatus;
  requestedAt: number;
}

export interface Quest {
  id: string;
  hostId: string;
  hostDisplayName: string;
  slot: QuestSlotKind;
  title: string;
  cn: string;                // 中文 short label
  location: string;          // human-readable
  latitude: number;
  longitude: number;
  startsAt: number;          // epoch ms
  seats: number;
  filled: number;
  rewardXp: number;
  requests: SlotRequest[];
  createdAt: number;
}
