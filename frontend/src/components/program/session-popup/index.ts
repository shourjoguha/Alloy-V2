// Modal System
export { Modal } from '@/components/ui/modal';
export type { ModalProps } from '@/components/ui/modal';
export { useModal } from '@/components/ui/modal-utils';

// Session Detail Popup Components
export { SessionDetailPopup } from '@/components/program/SessionDetailPopup';
export type { SessionDetailPopupProps } from '@/components/program/SessionDetailPopup';

export { ResponsiveSessionDetailPopup } from '@/components/program/ResponsiveSessionDetailPopup';
export { useSessionDetailPopup } from '@/hooks/use-session-detail-popup';
export type { ResponsiveSessionDetailPopupProps } from '@/components/program/ResponsiveSessionDetailPopup';

// Enhanced Components with Settings
export { SessionDetailPopupEnhanced } from '@/components/program/SessionDetailPopupEnhanced';
export type { SessionDetailPopupEnhancedProps } from '@/components/program/SessionDetailPopupEnhanced';

export { SessionCardEnhanced } from '@/components/program/SessionCardEnhanced';
export type { SessionCardEnhancedProps } from '@/components/program/SessionCardEnhanced';

// Settings Components
export { SessionPopupSettingsPanel } from '@/components/program/SessionPopupSettingsPanel';
export type { SessionPopupSettingsPanelProps } from '@/components/program/SessionPopupSettingsPanel';

// Demo and Testing
export { SessionPopupDemo } from '@/components/program/SessionPopupDemo';

// Settings Store
export { 
  useSessionPopupSettingsStore,
  defaultSessionPopupSettings,
  getAnimationDuration,
  getSectionSpacingClass,
  getFontSizeClass,
  getModalSize
} from '@/stores/session-popup-settings-store';
export type { SessionPopupSettings } from '@/stores/session-popup-settings-store';