import { useState, useRef } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Paperclip, Send, Smile } from 'lucide-react';

interface ComposerProps {
  onSend: (text: string, files?: File[]) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function Composer({ onSend, placeholder = 'Message', disabled }: ComposerProps) {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (text.trim() || fileInputRef.current?.files?.length) {
      const files = fileInputRef.current?.files 
        ? Array.from(fileInputRef.current.files) 
        : undefined;
      onSend(text.trim(), files);
      setText('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t bg-white px-4 py-3 flex-shrink-0">
      <div className="flex items-center gap-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="text-gray-500 hover:text-gray-700 transition-colors"
          disabled={disabled}
        >
          <Paperclip size={20} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*,.pdf,.doc,.docx"
          className="hidden"
        />

        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="flex-1 border-gray-300 rounded-full"
          disabled={disabled}
          data-testid="composer-input"
        />

        <button
          className="text-gray-500 hover:text-gray-700 transition-colors"
          disabled={disabled}
        >
          <Smile size={20} />
        </button>

        <Button
          onClick={handleSend}
          size="icon"
          className="rounded-full"
          style={{ backgroundColor: '#2AABEE' }}
          disabled={disabled || (!text.trim() && !fileInputRef.current?.files?.length)}
          data-testid="composer-send"
        >
          <Send size={18} />
        </Button>
      </div>
    </div>
  );
}


