import { User, Chat, Message } from '../types';

// Mock server accounts file data
export const SERVER_ACCOUNTS: User[] = [
  {
    id: 'acc1',
    nickname: 'dosiya888',
    phone: '9998889991111',
    lang: 'ENG',
    name: 'Dosiya',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=256&h=256&fit=crop',
    isOurAccount: true,
  },
];

export const MOCK_CHATS: Chat[] = [
  {
    id: 'chat1',
    peerId: 'guest1',
    peerName: 'John Smith',
    peerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=256&h=256&fit=crop',
    lastSeen: 'online',
    note: 'Met at conference 2024',
    hasPWA: true,
    hasPush: true,
    lastMessage: 'Thanks for the info!',
    unreadCount: 0,
  },
  {
    id: 'chat2',
    peerId: 'guest2',
    peerName: 'Emma Wilson',
    lastSeen: 'last seen recently',
    note: '',
    hasPWA: false,
    hasPush: true,
    lastMessage: 'When can we meet?',
    unreadCount: 2,
  },
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'msg1',
    chatId: 'chat1',
    senderId: 'guest1',
    text: 'Hey! How are you doing?',
    timestamp: '14:23',
    isOutgoing: false,
    isDelivered: true,
  },
  {
    id: 'msg2',
    chatId: 'chat1',
    senderId: 'acc1',
    text: "I'm doing great! Just finished a project I've been working on рџЋ‰",
    timestamp: '14:25',
    isOutgoing: true,
    isRead: true,
  },
];


