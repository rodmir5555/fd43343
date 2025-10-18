import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { UserPlus } from 'lucide-react';

interface PWACardProps {
  name: string;
  onAdd: () => void;
}

export function PWACard({ name, onAdd }: PWACardProps) {
  return (
    <Card className="my-2 max-w-md">
      <CardHeader>
        <CardTitle>Add &quot;{name}&quot; to contacts and save the chat icon to your home screen?</CardTitle>
        <CardDescription className="text-sm">
          The chat will be saved as persistent and available among your apps
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={onAdd}
          className="w-full"
          style={{ backgroundColor: '#2AABEE' }}
          data-testid="pwa-card-add"
        >
          <UserPlus size={18} className="mr-2" />
          Add contact
        </Button>
      </CardContent>
    </Card>
  );
}


