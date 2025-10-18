import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Check, CheckCheck } from "lucide-react";

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOutgoing: boolean;
  isRead?: boolean;
  sender?: {
    name: string;
    avatar?: string;
  };
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const { text, timestamp, isOutgoing, isRead, sender } = message;

  return (
    <div className={`flex gap-2 mb-3 ${isOutgoing ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isOutgoing && sender && (
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src={sender.avatar} alt={sender.name} />
          <AvatarFallback>{sender.name.charAt(0).toUpperCase()}</AvatarFallback>
        </Avatar>
      )}
      
      <div className={`flex flex-col max-w-[70%] ${isOutgoing ? 'items-end' : 'items-start'}`}>
        {!isOutgoing && sender && (
          <span className="text-sm mb-1 px-3" style={{ color: '#2AABEE' }}>
            {sender.name}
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
          <p className="break-words">{text}</p>
          
          <div className="flex items-center justify-end gap-1 mt-1">
            <span
              className="text-xs opacity-70"
            >
              {timestamp}
            </span>
            
            {isOutgoing && (
              <span className="opacity-70">
                {isRead ? (
                  <CheckCheck size={14} />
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


