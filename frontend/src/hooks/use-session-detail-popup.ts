import { useCallback, useState } from 'react';
import { useModal } from '@/components/ui/modal-utils';
import { Session } from '@/types';

export function useSessionDetailPopup() {
  const { isOpen, open, close } = useModal();
  const [currentSession, setCurrentSession] = useState<Session | null>(null);

  const showSessionDetails = useCallback((session: Session) => {
    setCurrentSession(session);
    open();
  }, [open]);

  const hideSessionDetails = useCallback(() => {
    close();
    setCurrentSession(null);
  }, [close]);

  return {
    isOpen,
    showSessionDetails,
    hideSessionDetails,
    currentSession
  };
}