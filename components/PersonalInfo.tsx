import { useState, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Input } from './ui/input';
import { Pencil } from 'lucide-react';
import { User } from '../types';

interface PersonalInfoProps {
  user: User;
  onUpdate: (updates: Partial<User>) => void;
}

export function PersonalInfo({ user, onUpdate }: PersonalInfoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name || user.nickname);
  const [phone, setPhone] = useState(user.phone);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onUpdate({ name, phone });
    setIsEditing(false);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In real app: upload, resize, compress on server
      const reader = new FileReader();
      reader.onload = (e) => {
        onUpdate({ avatar: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const getInitials = () => {
    if (user.name) return user.name.charAt(0).toUpperCase();
    if (user.nickname) return user.nickname.charAt(0).toUpperCase();
    return 'G';
  };

  return (
    <div className="p-6 border-b bg-white">
      {/* Account Info Label */}
      <div className="text-xs text-gray-500 mb-4 uppercase tracking-wide">
        Account Info
      </div>

      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer" onClick={handleAvatarClick}>
          <Avatar className="w-20 h-20">
            <AvatarImage src={user.avatar} alt={user.name || user.nickname} />
            <AvatarFallback className="bg-gradient-to-br from-purple-400 to-purple-600 text-white text-2xl">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-2">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="h-10"
                onBlur={handleSave}
                autoFocus
              />
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone"
                className="h-10"
                onBlur={handleSave}
              />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <span className="text-lg">{user.name || user.nickname}</span>
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-gray-500 hover:text-gray-700"
                  data-testid="edit-personal-info"
                >
                  <Pencil size={16} />
                </button>
              </div>
              <div className="text-gray-500">{user.phone}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


