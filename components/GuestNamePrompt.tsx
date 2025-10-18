import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Send } from 'lucide-react';

interface GuestNamePromptProps {
  isOpen: boolean;
  onSubmit: (name: string) => void;
}

export function GuestNamePrompt({ isOpen, onSubmit }: GuestNamePromptProps) {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Welcome!</DialogTitle>
          <DialogDescription>Please enter your name to continue</DialogDescription>
        </DialogHeader>
        <div className="mt-4 flex gap-2">
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your name..."
            className="flex-1"
            autoFocus
            data-testid="guest-name-input"
          />
          <Button
            onClick={handleSubmit}
            size="icon"
            style={{ backgroundColor: '#2AABEE' }}
            disabled={!name.trim()}
          >
            <Send size={18} />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}


