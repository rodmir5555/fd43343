import { useState } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaGalleryProps {
  media: MediaItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function MediaGallery({ media, initialIndex, isOpen, onClose }: MediaGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : media.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < media.length - 1 ? prev + 1 : 0));
  };

  const currentMedia = media[currentIndex];

  if (!currentMedia) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] p-0 bg-black">
        <div className="relative w-full h-full flex items-center justify-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-white hover:opacity-80"
          >
            <X size={24} />
          </button>

          {media.length > 1 && (
            <>
              <Button
                onClick={handlePrevious}
                className="absolute left-4 z-10 rounded-full"
                size="icon"
                variant="secondary"
              >
                <ChevronLeft size={24} />
              </Button>
              <Button
                onClick={handleNext}
                className="absolute right-4 z-10 rounded-full"
                size="icon"
                variant="secondary"
              >
                <ChevronRight size={24} />
              </Button>
            </>
          )}

          <div className="w-full h-full flex flex-col items-center justify-center p-4">
            {currentMedia.type === 'photo' ? (
              <img
                src={currentMedia.url}
                alt="Media"
                className="max-w-full max-h-full object-contain"
              />
            ) : currentMedia.type === 'video' ? (
              <video
                src={currentMedia.url}
                controls
                className="max-w-full max-h-full"
              />
            ) : null}

            {currentMedia.caption && (
              <div className="mt-4 text-white text-center max-w-2xl">
                {currentMedia.caption}
              </div>
            )}

            <div className="mt-2 text-white text-sm">
              {currentIndex + 1} / {media.length}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}


