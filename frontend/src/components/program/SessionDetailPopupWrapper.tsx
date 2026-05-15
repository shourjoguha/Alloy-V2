import React from 'react';
import { ResponsiveSessionDetailPopup } from './ResponsiveSessionDetailPopup';
import { useSessionDetailPopup } from '@/hooks/use-session-detail-popup';
import { ResponsiveSessionDetailPopupProps } from './ResponsiveSessionDetailPopup';

export function SessionDetailPopupWrapper(props: Omit<ResponsiveSessionDetailPopupProps, 'session' | 'isOpen' | 'onClose'>) {
  const { isOpen, hideSessionDetails, currentSession } = useSessionDetailPopup();
  
  if (!currentSession) return null;
  
  return (
    <ResponsiveSessionDetailPopup
      session={currentSession}
      isOpen={isOpen}
      onClose={hideSessionDetails}
      {...props}
    />
  );
}