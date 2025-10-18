import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { toast } from "sonner";

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PremiumModal({ isOpen, onClose }: PremiumModalProps) {
  const handleGetPremium = () => {
    toast.error('Error, please try later');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent data-testid="premium-modal">
        <DialogHeader>
          <DialogTitle>Premium Feature</DialogTitle>
          <DialogDescription>
            Only premium users can create chat links
          </DialogDescription>
        </DialogHeader>
        <div className="mt-4">
          <Button
            onClick={handleGetPremium}
            className="w-full"
            style={{ backgroundColor: '#2AABEE' }}
            data-testid="premium-get"
          >
            Get premium
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}


