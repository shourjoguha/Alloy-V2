# Session Detail Popup Component Architecture

## Overview

The Session Detail Popup system provides a comprehensive, responsive, and accessible way to display detailed session information within the Gainsly application. The architecture consists of a flexible modal system and specialized session components that integrate seamlessly with the existing design system.

## Component Architecture

### Core Modal System (`/components/ui/modal.tsx`)

The modal system provides the foundation for all popup interactions:

```typescript
// Modal overlay with backdrop and animations
ModalOverlay      // Backdrop with blur effect and click handling
ModalContent      // Content container with responsive sizing
ModalHeader       // Header section with title and close button
ModalTitle        // Styled title component
ModalDescription  // Subtitle/description text
ModalBody         // Scrollable content area
ModalFooter       // Action buttons section
ModalCloseButton  // Standard close button
ModalPortal       // Portal rendering for z-index management
```

### Session Detail Components

#### 1. SessionDetailPopup (`/components/program/SessionDetailPopup.tsx`)
Standard session detail popup with comprehensive exercise display:

```typescript
interface SessionDetailPopupProps {
  session: Session;
  isOpen: boolean;
  onClose: () => void;
  onStartSession?: () => void;
  onEditSession?: () => void;
  size?: 'sm' | 'md' | 'lg';
}
```

**Features:**
- Collapsible exercise sections (warmup, main, accessory, cooldown)
- Special circuit display with exercise sequencing
- Duration breakdown with time estimates
- Coach notes with expandable text
- Error state handling
- Responsive design with consistent animations

#### 2. ResponsiveSessionDetailPopup (`/components/program/ResponsiveSessionDetailPopup.tsx`)
Advanced popup that adapts layout based on screen size:

```typescript
interface ResponsiveSessionDetailPopupProps {
  session: Session;
  isOpen: boolean;
  onClose: () => void;
  onStartSession?: () => void;
  onEditSession?: () => void;
}
```

**Responsive Behaviors:**
- **Mobile (< 640px)**: Full-screen modal with slide-up animation
- **Tablet (640px - 1024px)**: Large centered modal with enhanced spacing
- **Desktop (> 1024px)**: Medium centered modal with hover states

#### 3. SessionCardEnhanced (`/components/program/SessionCardEnhanced.tsx`)
Enhanced SessionCard with integrated popup functionality:

```typescript
interface SessionCardProps {
  session: Session;
  defaultExpanded?: boolean;
  onStartSession?: () => void;
  onEditSession?: () => void;
  showViewDetails?: boolean;
}
```

**Integration Features:**
- Built-in "View Details" button
- Seamless popup integration
- Consistent styling with existing SessionCard
- Action button placement
- Loading state handling

## Design System Integration

### Color Scheme
The components use the existing Gainsly color tokens:

```css
/* Background colors */
--color-background-card: rgba(255, 255, 255, 0.05);
--color-background-secondary: #0f2744;
--color-background-input: rgba(255, 255, 255, 0.03);

/* Accent colors */
--color-primary: #2dd4bf;
--color-primary-hover: #5eead4;
--color-cta: #2dd4bf;
--color-cta-hover: #5eead4;

/* Status colors */
--color-error: #f87171;
--color-success: #14b8a6;
--color-warning: #fbbf24;
```

### Typography
Consistent with existing iOS-style font stack:

```css
--font-sans: 'Avenir Next', 'Avenir', 'SF Pro Text', 'Inter', -apple-system, sans-serif;
--font-weight-medium: 500;
--font-weight-semibold: 600;
```

### Spacing and Layout
Uses design system spacing tokens:

```css
--spacing-sm: 0.5rem;
--spacing-md: 0.75rem;
--spacing-lg: 1rem;
--spacing-xl: 1.5rem;

--radius-lg: 12px;
--radius-xl: 14px;
```

## Animation System

### CSS Animations
Defined in `globals.css` for consistent performance:

```css
/* Fade in animation */
.animate-fade-in {
  animation: fade-in var(--transition-normal) ease-out;
}

/* Scale in animation */
.animate-scale-in {
  animation: scale-in var(--transition-normal) ease-out;
}

/* Slide up animation */
.animate-slide-up {
  animation: slide-up var(--transition-normal) ease-out;
}
```

### Animation Timings
```css
--transition-fast: 150ms ease;
--transition-normal: 200ms ease;
--transition-slow: 300ms ease;
```

## Responsive Design

### Breakpoint System
```typescript
const responsiveConfig = {
  mobile: {
    maxWidth: '639px',
    animation: 'slideUp',
    layout: 'fullscreen',
    gestures: true
  },
  tablet: {
    minWidth: '640px',
    maxWidth: '1023px',
    animation: 'scaleIn',
    layout: 'centered',
    gestures: true
  },
  desktop: {
    minWidth: '1024px',
    animation: 'scaleIn',
    layout: 'centered',
    gestures: false
  }
};
```

### Mobile Optimizations
- Full-screen modal on small screens
- Sticky header with primary actions
- Safe area padding for notched devices
- Touch-friendly interaction targets (min 44px)
- Optimized scroll performance

### Tablet Optimizations
- Enhanced spacing and typography
- Landscape/portrait adaptation
- Improved touch interactions
- Better content hierarchy

### Desktop Optimizations
- Hover states for interactive elements
- Keyboard navigation enhancement
- Optimized cursor interactions
- Maximum content width limits

## Accessibility Features

### Keyboard Navigation
- **Escape**: Close modal
- **Tab**: Navigate through interactive elements
- **Enter**: Activate buttons and links
- **Space**: Toggle expandable sections

### Screen Reader Support
- ARIA labels and roles
- Live region announcements
- Proper focus management
- Semantic HTML structure

### Focus Management
- Focus trapping within modal
- Return focus to trigger element
- Visible focus indicators
- Logical tab order

### Motion Preferences
```css
@media (prefers-reduced-motion: reduce) {
  .animate-fade-in,
  .animate-scale-in,
  .animate-slide-up {
    animation: none;
    transition: opacity 0.1s;
  }
}
```

## Performance Optimizations

### Portal Rendering
- Mounts to document body for proper z-index
- Prevents CSS stacking context issues
- Isolates modal from parent component styles

### Lazy Mounting
- Modal content only renders when opened
- Reduces initial bundle size
- Improves page load performance

### Efficient Animations
- CSS-based animations for hardware acceleration
- Transform and opacity properties only
- Avoids layout-triggering properties

### Memory Management
- Proper cleanup of event listeners
- Removal of DOM elements on unmount
- Prevention of memory leaks

## Usage Examples

### Basic Session Detail Popup
```typescript
import { SessionDetailPopup } from '@/components/program';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        View Session Details
      </button>
      
      <SessionDetailPopup
        session={sessionData}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onStartSession={() => startSession(sessionData)}
        size="lg"
      />
    </>
  );
}
```

### Responsive Popup with Enhanced SessionCard
```typescript
import { SessionCardEnhanced } from '@/components/program';

function SessionList() {
  return (
    <div className="space-y-4">
      {sessions.map(session => (
        <SessionCardEnhanced
          key={session.id}
          session={session}
          defaultExpanded={false}
          onStartSession={() => handleStartSession(session)}
          onEditSession={() => handleEditSession(session)}
          showViewDetails={true}
        />
      ))}
    </div>
  );
}
```

### Custom Modal Usage
```typescript
import { ModalOverlay, ModalContent, ModalHeader, ModalTitle, ModalBody, ModalFooter } from '@/components/ui/modal';

function CustomModal() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <ModalOverlay isOpen={isOpen} onClose={() => setIsOpen(false)}>
      <ModalContent size="md">
        <ModalHeader>
          <ModalTitle>Custom Modal</ModalTitle>
          <ModalCloseButton onClick={() => setIsOpen(false)} />
        </ModalHeader>
        
        <ModalBody>
          <p>Custom modal content goes here.</p>
        </ModalBody>
        
        <ModalFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={() => handleConfirm()}>
            Confirm
          </Button>
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  );
}
```

## Error Handling

### Session Generation Errors
The components handle various error states:

```typescript
// Error detection from coach notes
const isError = session.coach_notes?.toLowerCase().includes('error') ||
               session.coach_notes?.toLowerCase().includes('failed') ||
               session.coach_notes?.toLowerCase().includes('issue');

// Error state UI
{isError && (
  <div className="bg-amber-500/10 border-b border-amber-500/30 px-4 py-3">
    <div className="flex items-center gap-2 text-amber-600">
      <AlertTriangle className="h-4 w-4" />
      <span>Session generation failed. Please regenerate or contact support.</span>
    </div>
  </div>
)}
```

### Loading States
- Skeleton loading for pending sessions
- Generation status indicators
- Progressive content loading
- Network error handling

## Testing Strategy

### Unit Tests
- Component rendering
- Props validation
- Event handling
- Accessibility attributes

### Integration Tests
- Modal open/close behavior
- Keyboard navigation
- Screen reader announcements
- Responsive behavior

### Visual Regression Tests
- Cross-browser compatibility
- Responsive layouts
- Animation consistency
- Theme variations

## Future Enhancements

### Planned Features
1. **Gesture Support**: Swipe-to-close on mobile
2. **Advanced Animations**: Page transitions and micro-interactions
3. **Theming System**: Dynamic theme switching
4. **Performance Monitoring**: Animation performance metrics
5. **Internationalization**: Multi-language support

### Potential Extensions
1. **Session Comparison**: Side-by-side session comparison
2. **Exercise Videos**: Embedded exercise demonstrations
3. **Real-time Updates**: Live session status updates
4. **Offline Support**: Cached session data
5. **Analytics Integration**: Usage tracking and insights

## Conclusion

The Session Detail Popup architecture provides a robust, scalable, and user-friendly solution for displaying detailed session information. The modular design allows for easy customization while maintaining consistency with the existing Gainsly design system. The responsive approach ensures optimal user experience across all devices, while comprehensive accessibility features make the components usable by everyone.