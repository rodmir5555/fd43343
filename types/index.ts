export interface User {
  id: string;
  nickname: string;
  phone: string;
  lang: string;
  name: string;
  avatar?: string;
  isOurAccount?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text?: string;
  media?: MediaItem[];
  timestamp: string;
  isOutgoing: boolean;
  isRead?: boolean;
  isDelivered?: boolean;
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video' | 'document';
  url: string;
  thumbnail?: string;
  caption?: string;
  filename?: string;
}

export interface Chat {
  id: string;
  peerId: string;
  peerName: string;
  peerAvatar?: string;
  lastSeen: string;
  note?: string;
  hasPWA?: boolean;
  hasPush?: boolean;
  lastMessage?: string;
  unreadCount?: number;
}

export interface AuthState {
  isAuthenticated: boolean;
  isGuest: boolean;
  user?: User;
  guestName?: string;
  firstChatId?: string;
}

export interface AutoReplyStep {
  type: 'sleep' | 'typing' | 'message' | 'waitReply' | 'image' | 'pwa' | 'push';
  value?: string | number;
}


