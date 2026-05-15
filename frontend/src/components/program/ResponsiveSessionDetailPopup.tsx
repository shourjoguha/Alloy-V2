import React from 'react';
import { Modal } from '@/components/ui/modal';
import { SessionDetailPopup } from './SessionDetailPopup';
import { Session, GenerationStatus } from '@/types';
import { cn } from '@/lib/utils';

export interface ResponsiveSessionDetailPopupProps {
  session: Session;
  isOpen: boolean;
  onClose: () => void;
  onStartSession?: () => void;
  onEditSession?: () => void;
  className?: string;
}

export function ResponsiveSessionDetailPopup({
  session,
  isOpen,
  onClose,
  onStartSession,
  onEditSession,
  className
}: ResponsiveSessionDetailPopupProps) {
  // Responsive sizing based on screen width
  const [size, setSize] = React.useState<'sm' | 'md' | 'lg'>('md');

  React.useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setSize('sm');
      } else if (width < 1024) {
        setSize('md');
      } else {
        setSize('lg');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mobile-specific full-screen modal
  if (size === 'sm') {
    return (
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="full"
        showCloseButton={false}
        className={cn("h-[100dvh] m-0 rounded-none", className)}
        overlayClassName="p-0"
      >
        <div className="h-full flex flex-col">
          {/* Mobile Header */}
          <div className="sticky top-0 z-10 bg-card border-b border-border p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Session Details</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          
          {/* Mobile Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <SessionDetailPopup
              session={session}
              onClose={onClose}
              onStartSession={onStartSession}
              onEditSession={onEditSession}
            />
          </div>
          
          {/* Mobile Action Bar */}
          <div className="sticky bottom-0 bg-card border-t border-border p-4">
            <div className="flex gap-3">
              {onStartSession && (
                <button
                  onClick={onStartSession}
                  className="flex-1 bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                  disabled={session.generation_status === GenerationStatus.FAILED}
                >
                  Start Session
                </button>
              )}
              <button
                onClick={onClose}
                className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  // Tablet and Desktop modal
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size={size}
      title="Session Details"
      className={className}
    >
      <SessionDetailPopup
        session={session}
        onClose={onClose}
        onStartSession={onStartSession}
        onEditSession={onEditSession}
      />
    </Modal>
  );
}



export default ResponsiveSessionDetailPopup;