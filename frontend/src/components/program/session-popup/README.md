# Session Detail Popup System

A comprehensive, responsive session detail popup system for Gainsly with dynamic scaling, smooth animations, and extensive customization options.

## 🎯 Features

### Core Functionality
- **Responsive Design**: Adapts seamlessly from mobile to desktop
- **Smooth Animations**: Hardware-accelerated CSS transitions
- **Accessibility**: Full keyboard navigation and screen reader support
- **Type Safety**: Complete TypeScript support with proper type definitions
- **Performance**: Optimized for fast loading and smooth interactions

### Session Display
- **Exercise Sections**: Warmup, Main, Accessory, Circuit, Finisher, Cooldown
- **Detailed Metrics**: Sets, reps, RPE, RIR, duration, rest periods
- **Circuit Support**: Special formatting for circuit-type exercises
- **Coach Notes**: Expandable text with truncation for long notes
- **Error Handling**: Graceful handling of generation failures

### Customization
- **Dynamic Settings**: Global configuration store with persistence
- **Color Schemes**: Customizable colors for different exercise types
- **Layout Options**: Compact, normal, or spacious spacing
- **Typography**: Small, medium, or large font sizes
- **Animation Control**: Enable/disable animations and adjust speed
- **Responsive Behavior**: Device-specific sizing and behavior

## 🚀 Quick Start

### Basic Usage

```tsx
import { SessionCardEnhanced } from '@/components/program/session-popup';

function MyComponent() {
  return (
    <SessionCardEnhanced
      session={sessionData}
      onStartSession={() => console.log('Starting session')}
      onEditSession={() => console.log('Editing session')}
    />
  );
}
```

### Manual Popup Control

```tsx
import { useSessionDetailPopup } from '@/components/program/session-popup';

function MyComponent() {
  const { showSessionDetails, ResponsiveSessionDetailPopup } = useSessionDetailPopup();

  const handleViewDetails = (session: Session) => {
    showSessionDetails(session);
  };

  return (
    <>
      <button onClick={() => handleViewDetails(sessionData)}>
        View Details
      </button>
      
      <ResponsiveSessionDetailPopup
        onStartSession={() => console.log('Starting session')}
        onEditSession={() => console.log('Editing session')}
      />
    </>
  );
}
```

### Settings Management

```tsx
import { 
  SessionPopupSettingsPanel,
  useSessionPopupSettingsStore 
} from '@/components/program/session-popup';

function SettingsPage() {
  const { settings, updateSetting } = useSessionPopupSettingsStore();

  return (
    <SessionPopupSettingsPanel
      onSave={(newSettings) => {
        console.log('Settings saved:', newSettings);
      }}
      onClose={() => {
        console.log('Settings closed');
      }}
    />
  );
}
```

## 📱 Responsive Behavior

### Mobile (< 640px)
- Full-screen modal with slide-up animation
- Touch-optimized interactions
- Safe area padding for notched devices
- Bottom action bar for primary actions

### Tablet (640px - 1024px)
- Large centered modal
- Enhanced spacing and typography
- Optimized for landscape/portrait rotation

### Desktop (> 1024px)
- Medium centered modal with hover states
- Keyboard navigation support
- Advanced interaction patterns

## 🎨 Customization Options

### Display Settings
```typescript
interface SessionPopupSettings {
  // Display preferences
  defaultSectionOpen: boolean;        // Expand sections by default
  showExerciseNumbers: boolean;       // Show numbered exercise indicators
  showDurationBreakdown: boolean;     // Display time estimates
  showRPEValues: boolean;             // Show Rate of Perceived Exertion
  showRIRValues: boolean;             // Show Reps in Reserve
  showRestTimes: boolean;             // Display rest periods
  showExerciseNotes: boolean;         // Show exercise-specific notes
  showCoachNotes: boolean;            // Show coaching notes
  
  // Animation preferences
  enableAnimations: boolean;          // Enable/disable all animations
  animationSpeed: 'fast' | 'normal' | 'slow';
  
  // Responsive preferences
  mobileFullScreen: boolean;        // Use full-screen on mobile
  tabletSize: 'sm' | 'md' | 'lg';   // Modal size on tablets
  desktopSize: 'sm' | 'md' | 'lg';  // Modal size on desktop
  
  // Layout preferences
  sectionSpacing: 'compact' | 'normal' | 'spacious';
  fontSize: 'small' | 'medium' | 'large';
  
  // Color schemes (CSS classes)
  warmupColor: string;               // e.g., 'text-yellow-600 dark:text-yellow-400'
  mainColor: string;                 // e.g., 'text-primary'
  accessoryColor: string;            // e.g., 'text-green-600 dark:text-green-400'
  circuitColor: string;              // e.g., 'text-purple-600 dark:text-purple-400'
  finisherColor: string;             // e.g., 'text-orange-600 dark:text-orange-400'
  cooldownColor: string;             // e.g., 'text-blue-600 dark:text-blue-400'
  
  // Action preferences
  showStartSession: boolean;          // Show start session button
  showEditSession: boolean;          // Show edit session button
  showQuickActions: boolean;         // Show hover actions
  
  // Advanced settings
  enableKeyboardShortcuts: boolean;   // Enable keyboard navigation
  autoFocusFirstAction: boolean;     // Auto-focus first action button
  closeOnOverlayClick: boolean;      // Close when clicking outside
  closeOnEscape: boolean;              // Close on Escape key
}
```

## 🧪 Testing & Demo

### Interactive Demo
```tsx
import { SessionPopupDemo } from '@/components/program/session-popup';

function DemoPage() {
  return <SessionPopupDemo />;
}
```

The demo includes:
- Multiple sample sessions (normal, error, minimal, circuit)
- Device view simulation (mobile/tablet/desktop)
- Settings panel integration
- Interactive testing of all features

## 🎯 Component Architecture

### Core Components

1. **Modal** (`@/components/ui/modal`)
   - Portal-based modal system
   - Responsive sizing and animations
   - Accessibility features
   - Focus management

2. **SessionDetailPopup** (`@/components/program/SessionDetailPopup`)
   - Core session display logic
   - Exercise section rendering
   - Circuit and finisher support
   - Coach notes handling

3. **ResponsiveSessionDetailPopup** (`@/components/program/ResponsiveSessionDetailPopup`)
   - Device-specific behavior
   - Responsive layout adaptation
   - Hook-based API

4. **SessionCardEnhanced** (`@/components/program/SessionCardEnhanced`)
   - Enhanced session card with integrated popup
   - Hover effects and quick actions
   - Error state handling

5. **SessionDetailPopupEnhanced** (`@/components/program/SessionDetailPopupEnhanced`)
   - Settings-aware version
   - Dynamic customization
   - Performance optimizations

6. **SessionPopupSettingsPanel** (`@/components/program/SessionPopupSettingsPanel`)
   - Comprehensive settings UI
   - Real-time preview
   - Settings persistence

### State Management

The system uses Zustand for settings management:

```typescript
const { settings, updateSetting, updateMultipleSettings, resetToDefaults } = useSessionPopupSettingsStore();
```

Settings are persisted to localStorage and automatically applied to all popup instances.

## 🎭 Design System Integration

The popup system integrates seamlessly with Gainsly's existing design system:

- **Colors**: Uses existing theme tokens (primary, secondary, accent, etc.)
- **Typography**: Inherits font stack and text styles
- **Spacing**: Uses consistent spacing scale
- **Components**: Integrates with Card, Button, Badge, and other UI components
- **Animations**: CSS-based with hardware acceleration
- **Accessibility**: Follows WCAG guidelines and ARIA best practices

## 🔧 Advanced Usage

### Custom Session Card

```tsx
import { useSessionDetailPopup } from '@/components/program/session-popup';

function CustomSessionCard({ session }: { session: Session }) {
  const { showSessionDetails, ResponsiveSessionDetailPopup } = useSessionDetailPopup();

  return (
    <div className="custom-card">
      <h3>{session.session_type}</h3>
      <p>Duration: {session.estimated_duration_minutes}min</p>
      
      <button onClick={() => showSessionDetails(session)}>
        View Full Details
      </button>
      
      <ResponsiveSessionDetailPopup
        onStartSession={() => console.log('Custom start logic')}
        onEditSession={() => console.log('Custom edit logic')}
      />
    </div>
  );
}
```

### Programmatic Settings Update

```tsx
import { useSessionPopupSettingsStore } from '@/components/program/session-popup';

function SettingsManager() {
  const { updateMultipleSettings } = useSessionPopupSettingsStore();

  const applyCompactMode = () => {
    updateMultipleSettings({
      sectionSpacing: 'compact',
      fontSize: 'small',
      showExerciseNumbers: false,
      showDurationBreakdown: false,
    });
  };

  const applyAccessibilityMode = () => {
    updateMultipleSettings({
      fontSize: 'large',
      enableAnimations: false,
      enableKeyboardShortcuts: true,
      autoFocusFirstAction: true,
    });
  };

  return (
    <div>
      <button onClick={applyCompactMode}>Compact Mode</button>
      <button onClick={applyAccessibilityMode}>Accessibility Mode</button>
    </div>
  );
}
```

## 🚀 Performance Optimizations

- **Lazy Loading**: Modal content is only rendered when opened
- **Memoization**: Heavy computations are memoized
- **CSS Animations**: Hardware-accelerated transforms
- **Event Debouncing**: Settings updates are debounced
- **Bundle Splitting**: Components can be code-split if needed
- **Memory Management**: Proper cleanup of event listeners and timeouts

## 🧪 Testing

The system includes comprehensive testing utilities:

```tsx
import { SessionPopupDemo } from '@/components/program/session-popup';

// Interactive demo with all features
<SessionPopupDemo />
```

Demo features:
- Multiple session types (normal, error, minimal, circuit)
- Device view simulation
- Settings panel integration
- Performance monitoring
- Accessibility testing

## 📚 API Reference

### Hooks

#### `useSessionDetailPopup()`
```typescript
const { 
  isOpen, 
  showSessionDetails, 
  hideSessionDetails, 
  currentSession, 
  ResponsiveSessionDetailPopup 
} = useSessionDetailPopup();
```

#### `useSessionPopupSettingsStore()`
```typescript
const { 
  settings, 
  updateSetting, 
  updateMultipleSettings, 
  resetToDefaults, 
  resetSetting 
} = useSessionPopupSettingsStore();
```

### Components

#### `SessionCardEnhanced`
```typescript
interface SessionCardEnhancedProps {
  session: Session;
  onStartSession?: () => void;
  onEditSession?: () => void;
  onViewDetails?: () => void;
  className?: string;
  showActions?: boolean;
  showViewDetails?: boolean;
}
```

#### `ResponsiveSessionDetailPopup`
```typescript
interface ResponsiveSessionDetailPopupProps {
  session: Session;
  isOpen: boolean;
  onClose: () => void;
  onStartSession?: () => void;
  onEditSession?: () => void;
  className?: string;
}
```

#### `SessionPopupSettingsPanel`
```typescript
interface SessionPopupSettingsPanelProps {
  className?: string;
  onClose?: () => void;
  onSave?: (settings: SessionPopupSettings) => void;
}
```

## 🎉 Conclusion

The Session Detail Popup System provides a comprehensive, production-ready solution for displaying detailed session information in Gainsly. With its responsive design, extensive customization options, and seamless integration with the existing design system, it offers both developers and users a superior experience for viewing and interacting with workout sessions.

The system is built with performance, accessibility, and maintainability in mind, making it suitable for production use while providing the flexibility needed for future enhancements.