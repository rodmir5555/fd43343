import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Check, CheckCheck } from 'lucide-react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
  peerName?: string;
  peerAvatar?: string;
  onMediaClick?: (mediaIndex: number) => void;
  onAvatarDoubleClick?: () => void;
}

export function MessageBubble({ 
  message, 
  peerName, 
  peerAvatar,
  onMediaClick,
  onAvatarDoubleClick 
}: MessageBubbleProps) {
  const { text, timestamp, isOutgoing, isRead, media, isDelivered } = message;

  const renderMedia = () => {
    if (!media || media.length === 0) return null;

    // Single media
    if (media.length === 1) {
      const item = media[0];
      return (
        <div 
          className="mb-2 cursor-pointer"
          onClick={() => onMediaClick?.(0)}
        >
          {item.type === 'photo' && (
            <img
              src={item.thumbnail || item.url}
              alt={item.caption}
              className="rounded-lg max-w-xs max-h-64 object-cover"
            />
          )}
          {item.type === 'video' && (
            <div className="relative">
              <video
                src={item.url}
                className="rounded-lg max-w-xs max-h-64"
                poster={item.thumbnail}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black bg-opacity-50 rounded-full p-3">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 4l10 6-10 6V4z" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }

    // Collage for multiple media
    const gridClass = media.length === 2 ? 'grid-cols-2' :
                      media.length === 3 ? 'grid-cols-2' :
                      media.length === 4 ? 'grid-cols-2' :
                      'grid-cols-3';
    
    return (
      <div className={`grid ${gridClass} gap-1 mb-2 max-w-xs`}>
        {media.slice(0, 6).map((item, index) => (
          <div
            key={item.id}
            className="relative cursor-pointer aspect-square overflow-hidden rounded"
            onClick={() => onMediaClick?.(index)}
          >
            <img
              src={item.thumbnail || item.url}
              alt={item.caption}
              className="w-full h-full object-cover"
            />
            {item.type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black bg-opacity-50 rounded-full p-2">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6 4l8 6-8 6V4z" />
                  </svg>
                </div>
              </div>
            )}
            {index === 5 && media.length > 6 && (
              <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center text-white">
                +{media.length - 6}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={`flex gap-2 mb-3 ${isOutgoing ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isOutgoing && peerName && (
        <Avatar 
          className="w-8 h-8 flex-shrink-0 cursor-pointer"
          onDoubleClick={onAvatarDoubleClick}
          data-testid="avatar-incoming"
        >
          <AvatarImage src={peerAvatar} alt={peerName} />
          <AvatarFallback>{peerName.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      )}
      
      <div className={`flex flex-col max-w-[70%] ${isOutgoing ? 'items-end' : 'items-start'}`}>
        {!isOutgoing && peerName && (
          <span className="text-sm mb-1 px-3" style={{ color: '#2AABEE' }}>
            {peerName}
          </span>
        )}
        
        <div
          className={`rounded-2xl px-3 py-2 ${
            isOutgoing
              ? 'rounded-tr-sm'
              : 'rounded-tl-sm'
          }`}
          style={{
            backgroundColor: isOutgoing ? '#2AABEE' : '#F0F0F0',
            color: isOutgoing ? '#FFFFFF' : '#000000',
          }}
        >
          {renderMedia()}
          
          {text && <p className="break-words">{text}</p>}
          
          <div className="flex items-center justify-end gap-1 mt-1">
            <span className="text-xs opacity-70">
              {timestamp}
            </span>
            
            {isOutgoing && (
              <span className="opacity-70">
                {isRead ? (
                  <CheckCheck size={14} />
                ) : isDelivered ? (
                  <CheckCheck size={14} className="opacity-50" />
                ) : (
                  <Check size={14} />
                )}
              </span>
            )}
          </div>
        </div>
      </div>
      
      {isOutgoing && <div className="w-8" />}
    </div>
  );
}


