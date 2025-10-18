import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { NotesField } from './NotesField';
import { Composer } from './Composer';
import { MediaGallery } from './MediaGallery';
import { PWACard } from './PWACard';
import { AddToContactsCard } from './AddToContactsCard';
import { Message, Chat, User, MediaItem } from '../types';
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface ChatScreenProps {
  chat: Chat;
  messages: Message[];
  currentUser?: User;
  isTyping: boolean;
  onBack: () => void;
  onSendMessage: (text: string, files?: File[]) => void;
  onSaveNote: (note: string) => void;
  onDeleteChat: () => void;
  onPWAInstall?: () => void;
}

export function ChatScreen({
  chat,
  messages,
  currentUser,
  isTyping,
  onBack,
  onSendMessage,
  onSaveNote,
  onDeleteChat,
  onPWAInstall,
}: ChatScreenProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [allMedia, setAllMedia] = useState<MediaItem[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const lastOutgoingTimestamp = useRef<string>('');

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Collect all media from peer messages
  useEffect(() => {
    const media: MediaItem[] = [];
    messages.forEach((msg) => {
      if (!msg.isOutgoing && msg.media) {
        media.push(...msg.media);
      }
    });
    setAllMedia(media);

    // Track last outgoing message
    const outgoing = messages.filter(m => m.isOutgoing);
    if (outgoing.length > 0) {
      lastOutgoingTimestamp.current = outgoing[outgoing.length - 1].timestamp;
    }
  }, [messages]);

  const handleMediaClick = (messageMedia: MediaItem[], index: number) => {
    // Find the index in all media
    const globalIndex = allMedia.findIndex(m => m.id === messageMedia[index].id);
    setGalleryIndex(globalIndex);
    setGalleryOpen(true);
  };

  const handleCopyNewIncoming = async () => {
    try {
      // Get all incoming messages after our last outgoing
      const newIncoming = messages.filter(msg => 
        !msg.isOutgoing && 
        (!lastOutgoingTimestamp.current || msg.timestamp > lastOutgoingTimestamp.current)
      );

      if (newIncoming.length === 0) {
        toast.info('No new messages');
        return;
      }

      // Extract text only, replace newlines with spaces
      const texts = newIncoming
        .map(msg => {
          const text = msg.text || '';
          return text.replace(/[\n\r]+/g, ' ');
        })
        .filter(t => t.trim());

      const combined = texts.join(' ');
      
      // Truncate at 10k chars
      const truncated = combined.substring(0, 10000);

      // Try clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(truncated);
        toast.success(`Copied ${newIncoming.length} messages`);
      } else {
        // Fallback: show modal for manual copy
        const textarea = document.createElement('textarea');
        textarea.value = truncated;
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
          toast.success(`Copied ${newIncoming.length} messages`);
        } catch (err) {
          // Show modal with text
          alert(`Please copy manually:\n\n${truncated}`);
        }
        document.body.removeChild(textarea);
      }

      // Analytics event
      console.log('clipboard:copyNew', { count: newIncoming.length });
    } catch (error) {
      toast.error('Failed to copy messages');
    }
  };

  const renderPWACard = () => {
    // Check if any message contains PWA card
    const hasPWACard = messages.some(msg => msg.text?.includes('$PWA_CARD'));
    if (!hasPWACard) return null;

    return (
      <div className="flex justify-start mb-3 px-4">
        <PWACard 
          name={currentUser?.name || currentUser?.nickname || 'Chat'}
          onAdd={() => {
            onPWAInstall?.();
            toast.success('PWA installed successfully');
          }}
        />
      </div>
    );
  };

  const renderAddToContactsCard = () => {
    // Show card in chats with messages (ready-made chats)
    if (messages.length === 0) return null;

    return (
      <div className="flex justify-start mb-3">
        <AddToContactsCard
          name={chat.peerName}
          onAdd={() => {
            toast.success(`${chat.peerName} added to contacts`);
          }}
        />
      </div>
    );
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
        style={{ backgroundColor: '#2AABEE' }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-white hover:opacity-80 transition-opacity"
            data-testid="back-button"
          >
            <ArrowLeft size={24} />
          </button>
          <Avatar className="w-10 h-10">
            <AvatarImage src={chat.peerAvatar} alt={chat.peerName} />
            <AvatarFallback className="bg-white text-blue-500">
              {chat.peerName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-white">{chat.peerName}</span>
            <span className="text-xs text-white/80">
              {isTyping ? 'typing...' : chat.lastSeen}
            </span>
          </div>
        </div>

        {currentUser?.isOurAccount && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="text-white hover:opacity-80 transition-opacity">
                <MoreVertical size={20} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={onDeleteChat}
                className="text-red-600"
                data-testid="delete-chat"
              >
                Delete chat
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Notes Field (our accounts only) */}
      {currentUser?.isOurAccount && (
        <NotesField
          chatId={chat.id}
          initialNote={chat.note || ''}
          onSave={onSaveNote}
        />
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-hidden bg-gradient-to-br from-purple-100 to-purple-200">
        <ScrollArea className="h-full p-4">
          <div className="space-y-1">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                peerName={message.isOutgoing ? undefined : chat.peerName}
                peerAvatar={message.isOutgoing ? undefined : chat.peerAvatar}
                onMediaClick={(index) => message.media && handleMediaClick(message.media, index)}
                onAvatarDoubleClick={currentUser?.isOurAccount ? handleCopyNewIncoming : undefined}
              />
            ))}
            {isTyping && (
              <TypingIndicator
                sender={{
                  name: chat.peerName,
                  avatar: chat.peerAvatar,
                }}
              />
            )}
            {renderPWACard()}
            {renderAddToContactsCard()}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </div>

      {/* Composer */}
      <Composer onSend={onSendMessage} />

      {/* Media Gallery */}
      {allMedia.length > 0 && (
        <MediaGallery
          media={allMedia}
          initialIndex={galleryIndex}
          isOpen={galleryOpen}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </div>
  );
}


