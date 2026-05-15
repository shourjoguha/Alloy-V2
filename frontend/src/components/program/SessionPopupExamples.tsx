import { useState } from 'react';
import { SessionCard, SessionDetailPopup, ResponsiveSessionDetailPopup } from '@/components/program';
import { Modal, Button } from '@/components/ui';
import type { Session } from '@/types';
import { SessionType, GenerationStatus } from '@/types';

/**
 * Session Detail Popup Usage Examples
 * 
 * This file demonstrates how to use the session detail popup components
 * with the existing Gainsly design system.
 */

export function SessionCardWithPopupExample() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [isDetailPopupOpen, setIsDetailPopupOpen] = useState(false);

  const handleViewDetails = (session: Session) => {
    setSelectedSession(session);
    setIsDetailPopupOpen(true);
  };

  const handleStartSession = (session: Session) => {
    console.log('Starting session:', session.id);
    // Implement session start logic here
  };

  const handleEditSession = (session: Session) => {
    console.log('Editing session:', session.id);
    // Implement session edit logic here
  };

  return (
    <div className="space-y-4">
      {/* Basic SessionCard with popup integration */}
      <SessionCard
        session={mockSession}
        defaultExpanded={false}
      />

      {/* SessionCard with custom popup handling */}
      <div>
        <SessionCard
          session={mockSession}
          defaultExpanded={false}
        />
        <button
          onClick={() => handleViewDetails(mockSession)}
          className="mt-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
        >
          View Session Details
        </button>
      </div>

      {/* Standalone SessionDetailPopup wrapped in Modal */}
      <Modal
        isOpen={isDetailPopupOpen}
        onClose={() => setIsDetailPopupOpen(false)}
        title="Session Details"
        size="lg"
      >
        <SessionDetailPopup
          session={selectedSession || mockSession}
          onClose={() => setIsDetailPopupOpen(false)}
          onStartSession={() => handleStartSession(selectedSession!)}
          onEditSession={() => handleEditSession(selectedSession!)}
        />
      </Modal>

      {/* Responsive SessionDetailPopup (recommended) */}
      <ResponsiveSessionDetailPopup
        session={mockSession}
        isOpen={isDetailPopupOpen}
        onClose={() => setIsDetailPopupOpen(false)}
        onStartSession={() => handleStartSession(selectedSession!)}
        onEditSession={() => handleEditSession(selectedSession!)}
      />
    </div>
  );
}

/**
 * Modal System Usage
 * 
 * The modal system provides a flexible foundation for creating
 * custom modals with consistent styling and behavior.
 */

export function CustomModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
      >
        Open Custom Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Custom Modal"
        size="md"
      >
        <div className="p-6">
          <p className="text-foreground-muted mb-4">
            This is a custom modal using the modal system components.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/**
 * Responsive Design Patterns
 * 
 * The components automatically adapt to different screen sizes:
 * 
 * Mobile (< 640px):
 * - Full-screen modal with slide-up animation
 * - Sticky header with primary actions
 * - Optimized touch targets
 * - Safe area padding for notched devices
 * 
 * Tablet (640px - 1024px):
 * - Large centered modal
 * - Enhanced spacing and typography
 * - Landscape/portrait optimization
 * 
 * Desktop (> 1024px):
 * - Medium centered modal
 * - Hover states and keyboard navigation
 * - Maximum content width optimization
 */

/**
 * Animation System
 * 
 * The components use CSS animations defined in globals.css:
 * 
 * animate-fade-in: Smooth opacity transition
 * animate-scale-in: Scale and opacity transition
 * animate-slide-up: Slide from bottom with fade
 * animate-slide-down: Slide from top with fade
 * 
 * All animations respect user motion preferences and
 * use hardware acceleration for smooth performance.
 */

/**
 * Accessibility Features
 * 
 * - Keyboard navigation (Tab, Escape, Enter)
 * - Screen reader announcements
 * - Focus management and trapping
 * - ARIA labels and roles
 * - High contrast mode support
 * - Reduced motion preferences
 * - Touch-friendly interactions
 */

/**
 * Performance Optimizations
 * 
 * - Portal rendering for proper z-index management
 * - Lazy mounting of modal content
 * - Efficient re-renders with React.memo
 * - Optimized animations with CSS transforms
 * - Debounced resize handlers
 * - Memory leak prevention with cleanup
 */

// Mock session data for examples
const mockSession: Session = {
  id: 1,
  microcycle_id: 1,
  session_date: "2024-02-15",
  day_number: 3,
  session_type: SessionType.UPPER,
  intent_tags: ["strength_focus", "shoulder_emphasis", "progressive_overload"],
  warmup: [
    {
      movement: "Arm Circles",
      sets: 2,
      reps: 15,
      notes: "Forward and backward"
    },
    {
      movement: "Band Pull-Aparts",
      sets: 2,
      reps: 20,
      notes: "Focus on shoulder blade retraction"
    }
  ],
  main: [
    {
      movement: "Overhead Press",
      sets: 4,
      reps: 8,
      target_rpe: 7,
      rest_seconds: 120,
      notes: "Focus on strict form"
    },
    {
      movement: "Weighted Pull-ups",
      sets: 4,
      reps: 6,
      target_rpe: 8,
      rest_seconds: 90,
      notes: "Add weight if possible"
    },
    {
      movement: "Bench Press",
      sets: 3,
      reps: 10,
      target_rpe: 7,
      rest_seconds: 120
    }
  ],
  accessory: [
    {
      movement: "Lateral Raises",
      sets: 3,
      reps: 15,
      target_rpe: 8,
      rest_seconds: 60
    },
    {
      movement: "Face Pulls",
      sets: 3,
      reps: 20,
      rest_seconds: 45
    }
  ],
  finisher: {
    type: "EMOM",
    circuit_type: "EMOM",
    duration_minutes: 8,
    exercises: [
      {
        movement: "Push-ups",
        reps: 10
      },
      {
        movement: "Burpees",
        reps: 5
      }
    ]
  },
  cooldown: [
    {
      movement: "Shoulder Dislocates",
      sets: 2,
      reps: 10
    },
    {
      movement: "Chest Stretch",
      duration_seconds: 30
    }
  ],
  estimated_duration_minutes: 75,
  warmup_duration_minutes: 10,
  main_duration_minutes: 35,
  accessory_duration_minutes: 15,
  finisher_duration_minutes: 8,
  cooldown_duration_minutes: 7,
  coach_notes: "Focus on maintaining strict form throughout the session. The EMOM finisher should be challenging but sustainable. Scale push-ups to knees if needed. Remember to warm up thoroughly before starting the main lifts.",
  has_circuits: false,
  generation_status: GenerationStatus.COMPLETED
};

export default {
  SessionCardWithPopupExample,
  CustomModalExample
};