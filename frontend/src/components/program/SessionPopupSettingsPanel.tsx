import React from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  Palette, 
  Monitor, 
  Zap, 
  Eye, 
  RotateCcw,
  Save,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  useSessionPopupSettingsStore,
  SessionPopupSettings 
} from '@/stores/session-popup-settings-store';
import { Badge } from '@/components/ui/badge';

export interface SessionPopupSettingsPanelProps {
  className?: string;
  onClose?: () => void;
  onSave?: (settings: SessionPopupSettings) => void;
}

function SettingsSection({ 
  title, 
  description, 
  icon, 
  children 
}: { 
  title: string; 
  description?: string; 
  icon: React.ReactNode; 
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </div>
      
      <div className="ml-11 space-y-4">
        {children}
      </div>
      
      <Separator />
    </div>
  );
}

function SettingsSwitch({ 
  label, 
  description, 
  checked, 
  onChange,
  disabled = false
}: { 
  label: string; 
  description?: string; 
  checked: boolean; 
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <Label className="font-medium text-foreground">{label}</Label>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
      />
    </div>
  );
}

function SettingsSelect({ 
  label, 
  description, 
  value, 
  onChange, 
  options 
}: { 
  label: string; 
  description?: string; 
  value: string; 
  onChange: (value: string) => void; 
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div>
      <Label className="font-medium text-foreground">{label}</Label>
      {description && (
        <p className="text-sm text-muted-foreground mt-1 mb-2">{description}</p>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function ColorSchemeSettings() {
  const { settings, updateSetting } = useSessionPopupSettingsStore();
  
  const colorOptions = [
    { value: 'text-yellow-600 dark:text-yellow-400', label: 'Yellow' },
    { value: 'text-orange-600 dark:text-orange-400', label: 'Orange' },
    { value: 'text-red-600 dark:text-red-400', label: 'Red' },
    { value: 'text-green-600 dark:text-green-400', label: 'Green' },
    { value: 'text-blue-600 dark:text-blue-400', label: 'Blue' },
    { value: 'text-purple-600 dark:text-purple-400', label: 'Purple' },
    { value: 'text-pink-600 dark:text-pink-400', label: 'Pink' },
    { value: 'text-primary', label: 'Primary' },
  ];

  return (
    <div className="grid gap-4">
      <div>
        <Label className="font-medium text-foreground">Warmup Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('warmupColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.warmupColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
      
      <div>
        <Label className="font-medium text-foreground">Main Exercises Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('mainColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.mainColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
      
      <div>
        <Label className="font-medium text-foreground">Accessory Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('accessoryColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.accessoryColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
      
      <div>
        <Label className="font-medium text-foreground">Circuit Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('circuitColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.circuitColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
      
      <div>
        <Label className="font-medium text-foreground">Finisher Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('finisherColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.finisherColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
      
      <div>
        <Label className="font-medium text-foreground">Cooldown Color</Label>
        <div className="flex gap-2 mt-2">
          {colorOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => updateSetting('cooldownColor', option.value)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all",
                settings.cooldownColor === option.value ? "border-primary scale-110" : "border-border",
                option.value
              )}
              aria-label={option.label}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SessionPopupSettingsPanel({ className, onClose, onSave }: SessionPopupSettingsPanelProps) {
  const { settings, updateSetting, updateMultipleSettings, resetToDefaults } = useSessionPopupSettingsStore();
  const [hasChanges, setHasChanges] = React.useState(false);
  const [originalSettings] = React.useState(settings);

  React.useEffect(() => {
    const hasAnyChanges = JSON.stringify(settings) !== JSON.stringify(originalSettings);
    setHasChanges(hasAnyChanges);
  }, [settings, originalSettings]);

  const handleSave = () => {
    if (onSave) {
      onSave(settings);
    }
    if (onClose) {
      onClose();
    }
  };

  const handleReset = () => {
    resetToDefaults();
  };

  const handleClose = () => {
    if (hasChanges) {
      const shouldClose = window.confirm('You have unsaved changes. Are you sure you want to close?');
      if (shouldClose) {
        updateMultipleSettings(originalSettings);
        if (onClose) {
          onClose();
        }
      }
    } else {
      if (onClose) {
        onClose();
      }
    }
  };

  return (
    <div className={cn("max-w-2xl mx-auto p-6 space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <Settings className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Session Popup Settings</h2>
            <p className="text-sm text-muted-foreground">Customize your session detail popup experience</p>
          </div>
        </div>
        
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="ml-auto"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Unsaved Changes Indicator */}
      {hasChanges && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300">
          <Badge variant="outline" className="border-amber-500/50 text-amber-700 dark:text-amber-300">
            Unsaved Changes
          </Badge>
          <span className="text-sm">You have unsaved changes</span>
        </div>
      )}

      {/* Display Settings */}
      <SettingsSection
        title="Display Preferences"
        description="Control what information is shown in the session popup"
        icon={<Eye className="h-5 w-5" />}
      >
        <SettingsSwitch
          label="Show Exercise Numbers"
          description="Display numbered indicators for each exercise"
          checked={settings.showExerciseNumbers}
          onChange={(checked) => updateSetting('showExerciseNumbers', checked)}
        />
        
        <SettingsSwitch
          label="Show Duration Breakdown"
          description="Display time estimates for exercises and sections"
          checked={settings.showDurationBreakdown}
          onChange={(checked) => updateSetting('showDurationBreakdown', checked)}
        />
        
        <SettingsSwitch
          label="Show RPE Values"
          description="Display Rate of Perceived Exertion ratings"
          checked={settings.showRPEValues}
          onChange={(checked) => updateSetting('showRPEValues', checked)}
        />
        
        <SettingsSwitch
          label="Show RIR Values"
          description="Display Reps in Reserve indicators"
          checked={settings.showRIRValues}
          onChange={(checked) => updateSetting('showRIRValues', checked)}
        />
        
        <SettingsSwitch
          label="Show Rest Times"
          description="Display recommended rest periods between sets"
          checked={settings.showRestTimes}
          onChange={(checked) => updateSetting('showRestTimes', checked)}
        />
        
        <SettingsSwitch
          label="Show Exercise Notes"
          description="Display notes and instructions for exercises"
          checked={settings.showExerciseNotes}
          onChange={(checked) => updateSetting('showExerciseNotes', checked)}
        />
        
        <SettingsSwitch
          label="Show Coach Notes"
          description="Display coaching notes and guidance"
          checked={settings.showCoachNotes}
          onChange={(checked) => updateSetting('showCoachNotes', checked)}
        />
        
        <SettingsSwitch
          label="Open Sections by Default"
          description="Expand all exercise sections when popup opens"
          checked={settings.defaultSectionOpen}
          onChange={(checked) => updateSetting('defaultSectionOpen', checked)}
        />
      </SettingsSection>

      {/* Animation Settings */}
      <SettingsSection
        title="Animation Preferences"
        description="Control animations and transitions"
        icon={<Zap className="h-5 w-5" />}
      >
        <SettingsSwitch
          label="Enable Animations"
          description="Enable smooth transitions and animations"
          checked={settings.enableAnimations}
          onChange={(checked) => updateSetting('enableAnimations', checked)}
        />
        
        <SettingsSelect
          label="Animation Speed"
          description="Speed of animations and transitions"
          value={settings.animationSpeed}
          onChange={(value) => updateSetting('animationSpeed', value as SessionPopupSettings['animationSpeed'])}
          options={[
            { value: 'fast', label: 'Fast (150ms)' },
            { value: 'normal', label: 'Normal (250ms)' },
            { value: 'slow', label: 'Slow (400ms)' },
          ]}
        />
      </SettingsSection>

      {/* Responsive Settings */}
      <SettingsSection
        title="Responsive Layout"
        description="Control popup behavior on different devices"
        icon={<Monitor className="h-5 w-5" />}
      >
        <SettingsSwitch
          label="Mobile Full Screen"
          description="Use full-screen popup on mobile devices"
          checked={settings.mobileFullScreen}
          onChange={(checked) => updateSetting('mobileFullScreen', checked)}
        />
        
        <SettingsSelect
          label="Tablet Size"
          description="Popup size on tablet devices"
          value={settings.tabletSize}
          onChange={(value) => updateSetting('tabletSize', value as SessionPopupSettings['tabletSize'])}
          options={[
            { value: 'sm', label: 'Small' },
            { value: 'md', label: 'Medium' },
            { value: 'lg', label: 'Large' },
          ]}
        />
        
        <SettingsSelect
          label="Desktop Size"
          description="Popup size on desktop devices"
          value={settings.desktopSize}
          onChange={(value) => updateSetting('desktopSize', value as SessionPopupSettings['desktopSize'])}
          options={[
            { value: 'sm', label: 'Small' },
            { value: 'md', label: 'Medium' },
            { value: 'lg', label: 'Large' },
          ]}
        />
      </SettingsSection>

      {/* Layout Settings */}
      <SettingsSection
        title="Layout & Typography"
        description="Control spacing and text size"
        icon={<Eye className="h-5 w-5" />}
      >
        <SettingsSelect
          label="Section Spacing"
          description="Space between different sections"
          value={settings.sectionSpacing}
          onChange={(value) => updateSetting('sectionSpacing', value as SessionPopupSettings['sectionSpacing'])}
          options={[
            { value: 'compact', label: 'Compact' },
            { value: 'normal', label: 'Normal' },
            { value: 'spacious', label: 'Spacious' },
          ]}
        />
        
        <SettingsSelect
          label="Font Size"
          description="Text size throughout the popup"
          value={settings.fontSize}
          onChange={(value) => updateSetting('fontSize', value as SessionPopupSettings['fontSize'])}
          options={[
            { value: 'small', label: 'Small' },
            { value: 'medium', label: 'Medium' },
            { value: 'large', label: 'Large' },
          ]}
        />
      </SettingsSection>

      {/* Action Settings */}
      <SettingsSection
        title="Action Buttons"
        description="Control which action buttons are shown"
        icon={<Zap className="h-5 w-5" />}
      >
        <SettingsSwitch
          label="Show Start Session Button"
          description="Display the start session button"
          checked={settings.showStartSession}
          onChange={(checked) => updateSetting('showStartSession', checked)}
        />
        
        <SettingsSwitch
          label="Show Edit Session Button"
          description="Display the edit session button"
          checked={settings.showEditSession}
          onChange={(checked) => updateSetting('showEditSession', checked)}
        />
        
        <SettingsSwitch
          label="Show Quick Actions"
          description="Display quick action buttons on hover"
          checked={settings.showQuickActions}
          onChange={(checked) => updateSetting('showQuickActions', checked)}
        />
      </SettingsSection>

      {/* Advanced Settings */}
      <SettingsSection
        title="Advanced Settings"
        description="Keyboard shortcuts and behavior"
        icon={<Settings className="h-5 w-5" />}
      >
        <SettingsSwitch
          label="Enable Keyboard Shortcuts"
          description="Allow keyboard navigation (Escape to close, etc.)"
          checked={settings.enableKeyboardShortcuts}
          onChange={(checked) => updateSetting('enableKeyboardShortcuts', checked)}
        />
        
        <SettingsSwitch
          label="Auto Focus First Action"
          description="Automatically focus the first action button when popup opens"
          checked={settings.autoFocusFirstAction}
          onChange={(checked) => updateSetting('autoFocusFirstAction', checked)}
        />
        
        <SettingsSwitch
          label="Close on Overlay Click"
          description="Close popup when clicking outside the content area"
          checked={settings.closeOnOverlayClick}
          onChange={(checked) => updateSetting('closeOnOverlayClick', checked)}
        />
        
        <SettingsSwitch
          label="Close on Escape Key"
          description="Close popup when pressing the Escape key"
          checked={settings.closeOnEscape}
          onChange={(checked) => updateSetting('closeOnEscape', checked)}
        />
      </SettingsSection>

      {/* Color Scheme Settings */}
      <SettingsSection
        title="Color Scheme"
        description="Customize colors for different exercise types"
        icon={<Palette className="h-5 w-5" />}
      >
        <ColorSchemeSettings />
      </SettingsSection>

      {/* Footer Actions */}
      <div className="flex gap-3 pt-6">
        <Button
          variant="outline"
          onClick={handleReset}
          className="flex items-center gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Reset to Defaults
        </Button>
        
        <div className="ml-auto flex gap-3">
          {onClose && (
            <Button
              variant="ghost"
              onClick={handleClose}
            >
              Cancel
            </Button>
          )}
          
          <Button
            onClick={handleSave}
            className="flex items-center gap-2"
            disabled={!hasChanges}
          >
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SessionPopupSettingsPanel;