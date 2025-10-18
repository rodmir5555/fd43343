import { PersonalInfo } from './PersonalInfo';
import { ContactRow } from './ContactRow';
import { Button } from './ui/button';
import { User, Chat } from '../types';
import { ScrollArea } from './ui/scroll-area';

interface ContactListProps {
  user?: User;
  chats: Chat[];
  onChatSelect: (chatId: string) => void;
  onUserUpdate: (updates: Partial<User>) => void;
  onCreateLink: () => void;
}

export function ContactList({ user, chats, onChatSelect, onUserUpdate, onCreateLink }: ContactListProps) {
  return (
    <div className="h-screen flex flex-col bg-white border-r">
      {user && <PersonalInfo user={user} onUpdate={onUserUpdate} />}

      <ScrollArea className="flex-1">
        <div>
          {chats.map((chat) => (
            <ContactRow key={chat.id} chat={chat} onClick={() => onChatSelect(chat.id)} />
          ))}
        </div>

        {chats.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <p>No chats yet</p>
          </div>
        )}
      </ScrollArea>

      {user?.isOurAccount && (
        <div className="p-4 border-t">
          <Button
            onClick={onCreateLink}
            className="w-full"
            variant="outline"
            data-testid="create-link-button"
          >
            Create chat link
          </Button>
        </div>
      )}
    </div>
  );
}


