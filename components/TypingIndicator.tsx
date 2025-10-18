import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface TypingIndicatorProps {
  sender: {
    name: string;
    avatar?: string;
  };
}

export function TypingIndicator({ sender }: TypingIndicatorProps) {
  return (
    <div className="flex gap-2 mb-3">
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarImage src={sender.avatar} alt={sender.name} />
        <AvatarFallback>{sender.name.charAt(0).toUpperCase()}</AvatarFallback>
      </Avatar>
      
      <div className="flex flex-col max-w-[70%]">
        <span className="text-sm mb-1 px-3" style={{ color: '#2AABEE' }}>
          {sender.name}
        </span>
        
        <div
          className="rounded-2xl rounded-tl-sm px-3 py-2"
          style={{
            backgroundColor: '#F0F0F0',
            color: '#000000',
          }}
        >
          <div className="flex gap-1 items-center h-5">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}


