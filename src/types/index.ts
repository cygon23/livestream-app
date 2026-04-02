export interface User {
  id: string;
  username: string;
  avatarUrl: string;
  isVerified?: boolean;
}

export interface Stream {
  id: string;
  title: string;
  thumbnailUrl: string;
  viewerCount: number;
  category: string;
  streamer: User;
  isLive: boolean;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  user: User;
  text: string;
  timestamp: string;
}

// Dummy export to ensure ESM module validity after interface erasure
export const _types_sentinel = true;

