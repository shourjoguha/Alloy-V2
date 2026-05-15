import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SessionPopupSettings {
  // Display preferences
  defaultSectionOpen: boolean;
  showExerciseNumbers: boolean;
  showDurationBreakdown: boolean;
  showRPEValues: boolean;
  showRIRValues: boolean;
  showRestTimes: boolean;
  showExerciseNotes: boolean;
  showCoachNotes: boolean;
  
  // Animation preferences
  enableAnimations: boolean;
  animationSpeed: 'fast' | 'normal' | 'slow';
  
  // Responsive preferences
  mobileFullScreen: boolean;
  tabletSize: 'sm' | 'md' | 'lg';
  desktopSize: 'sm' | 'md' | 'lg';
  
  // Color scheme preferences
  warmupColor: string;
  mainColor: string;
  accessoryColor: string;
  circuitColor: string;
  finisherColor: string;
  cooldownColor: string;
  
  // Layout preferences
  sectionSpacing: 'compact' | 'normal' | 'spacious';
  fontSize: 'small' | 'medium' | 'large';
  
  // Action preferences
  showStartSession: boolean;
  showEditSession: boolean;
  showQuickActions: boolean;
  
  // Advanced settings
  enableKeyboardShortcuts: boolean;
  autoFocusFirstAction: boolean;
  closeOnOverlayClick: boolean;
  closeOnEscape: boolean;
}

export const defaultSessionPopupSettings: SessionPopupSettings = {
  // Display preferences
  defaultSectionOpen: true,
  showExerciseNumbers: true,
  showDurationBreakdown: true,
  showRPEValues: true,
  showRIRValues: true,
  showRestTimes: true,
  showExerciseNotes: true,
  showCoachNotes: true,
  
  // Animation preferences
  enableAnimations: true,
  animationSpeed: 'normal',
  
  // Responsive preferences
  mobileFullScreen: true,
  tabletSize: 'md',
  desktopSize: 'md',
  
  // Color scheme preferences
  warmupColor: 'text-yellow-600 dark:text-yellow-400',
  mainColor: 'text-primary',
  accessoryColor: 'text-green-600 dark:text-green-400',
  circuitColor: 'text-purple-600 dark:text-purple-400',
  finisherColor: 'text-orange-600 dark:text-orange-400',
  cooldownColor: 'text-blue-600 dark:text-blue-400',
  
  // Layout preferences
  sectionSpacing: 'normal',
  fontSize: 'medium',
  
  // Action preferences
  showStartSession: true,
  showEditSession: true,
  showQuickActions: true,
  
  // Advanced settings
  enableKeyboardShortcuts: true,
  autoFocusFirstAction: true,
  closeOnOverlayClick: true,
  closeOnEscape: true,
};

interface SessionPopupSettingsStore {
  settings: SessionPopupSettings;
  updateSetting: <K extends keyof SessionPopupSettings>(
    key: K,
    value: SessionPopupSettings[K]
  ) => void;
  updateMultipleSettings: (updates: Partial<SessionPopupSettings>) => void;
  resetToDefaults: () => void;
  resetSetting: (key: keyof SessionPopupSettings) => void;
}

export const useSessionPopupSettingsStore = create<SessionPopupSettingsStore>()(
  persist(
    (set) => ({
      settings: defaultSessionPopupSettings,
      
      updateSetting: (key, value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [key]: value,
          },
        })),
      
      updateMultipleSettings: (updates) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ...updates,
          },
        })),
      
      resetToDefaults: () =>
        set(() => ({
          settings: defaultSessionPopupSettings,
        })),
      
      resetSetting: (key) =>
        set((state) => ({
          settings: {
            ...state.settings,
            [key]: defaultSessionPopupSettings[key],
          },
        })),
    }),
    {
      name: 'session-popup-settings',
      version: 1,
    }
  )
);

// Utility functions for settings
export function getAnimationDuration(speed: SessionPopupSettings['animationSpeed']): number {
  switch (speed) {
    case 'fast': return 150;
    case 'slow': return 400;
    default: return 250;
  }
}

export function getSectionSpacingClass(spacing: SessionPopupSettings['sectionSpacing']): string {
  switch (spacing) {
    case 'compact': return 'space-y-2';
    case 'spacious': return 'space-y-6';
    default: return 'space-y-4';
  }
}

export function getFontSizeClass(size: SessionPopupSettings['fontSize']): string {
  switch (size) {
    case 'small': return 'text-xs';
    case 'large': return 'text-base';
    default: return 'text-sm';
  }
}

export function getModalSize(
  device: 'mobile' | 'tablet' | 'desktop',
  settings: SessionPopupSettings
): 'sm' | 'md' | 'lg' | 'full' {
  if (device === 'mobile' && settings.mobileFullScreen) {
    return 'full';
  }
  
  switch (device) {
    case 'tablet': return settings.tabletSize;
    case 'desktop': return settings.desktopSize;
    default: return 'md';
  }
}