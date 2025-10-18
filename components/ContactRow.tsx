import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Chat } from '../types';

interface ContactRowProps {
  chat: Chat;
  onClick: () => void;
}

export function ContactRow({ chat, onClick }: ContactRowProps) {
  const getInitials = () => {
    return chat.peerName.charAt(0).toUpperCase();
  };

  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b transition-colors"
      data-testid={`contact-row-${chat.id}`}
    >
      <Avatar className="w-12 h-12">
        <AvatarImage src={chat.peerAvatar} alt={chat.peerName} />
        <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white">
          {getInitials()}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="font-medium truncate">{chat.peerName}</span>
          <div className="flex items-center gap-1">
            {chat.hasPWA && (
              <Badge variant="outline" className="text-xs px-1 py-0">
                PWA
              </Badge>
            )}
            {chat.hasPush && (
              <Badge variant="outline" className="text-xs px-1 py-0">
                Push
              </Badge>
            )}
          </div>
        </div>

        <div className="text-sm text-gray-500 truncate">
          {chat.note || chat.lastMessage || 'No messages yet'}
        </div>

        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-400">{chat.lastSeen}</span>
          {chat.unreadCount! > 0 && (
            <Badge
              className="rounded-full h-5 min-w-5 flex items-center justify-center px-1.5"
              style={{ backgroundColor: '#2AABEE' }}
            >
              {chat.unreadCount}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}


