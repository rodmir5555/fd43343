import { UserPlus } from 'lucide-react';
import { Button } from './ui/button';

interface AddToContactsCardProps {
  name: string;
  onAdd: () => void;
}

export function AddToContactsCard({ name, onAdd }: AddToContactsCardProps) {
  return (
    <div className="max-w-md bg-white rounded-xl shadow-lg p-5 border border-gray-200">
      <div className="mb-4">
        <h3 className="text-gray-900 mb-2">
          Add "{name}" to contacts and save the chat icon to your home screen?
        </h3>
        <p className="text-sm text-gray-500">
          the chat will be saved as persistent and available among your apps
        </p>
      </div>
      <Button
        onClick={onAdd}
        className="w-full bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white"
      >
        <UserPlus size={18} className="mr-2" />
        Add contact
      </Button>
    </div>
  );
}


