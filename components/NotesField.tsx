import { useState, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Save } from 'lucide-react';
import { toast } from "sonner";

interface NotesFieldProps {
  chatId: string;
  initialNote: string;
  onSave: (note: string) => void;
}

export function NotesField({ chatId, initialNote, onSave }: NotesFieldProps) {
  const [note, setNote] = useState(initialNote);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setNote(initialNote);
  }, [chatId, initialNote]);

  useEffect(() => {
    // Autosave on input pause
    const timer = setTimeout(() => {
      if (note !== initialNote) {
        handleSave();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [note]);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));
    onSave(note);
    setIsSaving(false);
  };

  return (
    <div className="px-4 py-3 border-b bg-gray-50 flex items-center gap-2">
      <Input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add a note about this contact..."
        className="flex-1 bg-white"
        data-testid="notes-field"
      />
      <Button
        onClick={handleSave}
        size="icon"
        variant="ghost"
        disabled={isSaving}
        data-testid="notes-save"
      >
        <Save size={18} className={isSaving ? 'opacity-50' : ''} />
      </Button>
    </div>
  );
}


