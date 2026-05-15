import React from 'react';
import { SessionCardEnhanced } from './SessionCardEnhanced';
import { SessionPopupSettingsPanel } from './SessionPopupSettingsPanel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Settings, 
  Eye, 
  Smartphone, 
  Tablet, 
  Monitor,
  RotateCcw,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { Session, SessionType, GenerationStatus } from '@/types';
import { cn } from '@/lib/utils';
import { useSessionDetailPopup } from '@/hooks/use-session-detail-popup';
import { SessionDetailPopupWrapper } from './SessionDetailPopupWrapper';

// Sample session data for testing
const sampleSession: Session = {
  id: 1,
  microcycle_id: 1,
  day_number: 1,
  session_type: SessionType.UPPER,
  session_date: '2024-01-15',
  intent_tags: ['strength', 'hypertrophy', 'upper body'],
  generation_status: GenerationStatus.COMPLETED,
  estimated_duration_minutes: 75,
  coach_notes: "Focus on maintaining proper form throughout all movements. Rest adequately between heavy sets. For the finisher, push yourself but maintain good technique. Remember to warm up thoroughly before starting the working sets.",
  
  warmup: [
    {
      movement: 'Dynamic Shoulder Mobility',
      duration_seconds: 300,
      notes: 'Arm circles, shoulder rolls, and band pull-aparts'
    },
    {
      movement: 'Light Bench Press',
      sets: 2,
      reps: 15,
      duration_seconds: 180,
      rest_seconds: 60,
      notes: 'Progressive loading, start with just the bar'
    }
  ],
  
  main: [
    {
      movement: 'Barbell Bench Press',
      sets: 4,
      rep_range_min: 6,
      rep_range_max: 8,
      target_rpe: 8,
      rest_seconds: 180,
      notes: 'Control the descent, explosive press'
    },
    {
      movement: 'Weighted Pull-ups',
      sets: 4,
      reps: 8,
      target_rpe: 7,
      rest_seconds: 150,
      notes: 'Full range of motion, chest to bar'
    },
    {
      movement: 'Overhead Press',
      sets: 3,
      reps: 10,
      target_rpe: 7,
      rest_seconds: 120,
      notes: 'Strict form, no leg drive'
    },
    {
      movement: 'Barbell Rows',
      sets: 3,
      reps: 12,
      target_rpe: 7,
      rest_seconds: 90,
      notes: 'Pull to lower chest, squeeze shoulder blades'
    }
  ],
  
  accessory: [
    {
      movement: 'Dumbbell Lateral Raises',
      sets: 3,
      reps: 15,
      target_rpe: 8,
      rest_seconds: 60,
      notes: 'Light weight, strict form'
    },
    {
      movement: 'Face Pulls',
      sets: 3,
      reps: 20,
      target_rpe: 7,
      rest_seconds: 45,
      notes: 'External rotation at the end'
    },
    {
      movement: 'Tricep Dips',
      sets: 3,
      reps: 12,
      target_rpe: 8,
      rest_seconds: 60
    }
  ],
  
  finisher: {
    type: 'circuit',
    rounds: 3,
    exercises: [
      {
        movement: 'Push-ups',
        reps: 15,
        duration_seconds: 45
      },
      {
        movement: 'Mountain Climbers',
        reps: 20,
        duration_seconds: 30
      },
      {
        movement: 'Burpees',
        reps: 10,
        duration_seconds: 60
      }
    ]
  },
  
  cooldown: [
    {
      movement: 'Static Stretching',
      duration_seconds: 600,
      notes: 'Focus on chest, shoulders, and triceps'
    }
  ]
};

const errorSession: Session = {
  ...sampleSession,
  id: 2,
  generation_status: GenerationStatus.FAILED,
  coach_notes: "This session failed to generate properly. Please regenerate the session to get complete workout details."
};

const minimalSession: Session = {
  id: 3,
  microcycle_id: 1,
  day_number: 2,
  session_type: SessionType.RECOVERY,
  intent_tags: ['recovery', 'mobility'],
  generation_status: GenerationStatus.COMPLETED,
  estimated_duration_minutes: 30,
  main: [
    {
      movement: 'Light Cardio',
      duration_seconds: 900,
      notes: 'Easy pace, conversational effort'
    }
  ]
};

const circuitSession: Session = {
  id: 4,
  microcycle_id: 1,
  day_number: 3,
  session_type: SessionType.CARDIO,
  intent_tags: ['hiit', 'conditioning', 'fat loss'],
  generation_status: GenerationStatus.COMPLETED,
  estimated_duration_minutes: 45,
  
  circuit: {
    circuit_id: 1,
    name: 'HIIT Circuit',
    circuit_type: 'rounds_for_time',
    difficulty_tier: 1,
    estimated_duration_seconds: 720,
    default_rounds: 4,
    primary_region: 'full_body',
    primary_muscles: ['quadriceps', 'glutes', 'shoulders'],
    exercises: [
      {
        movement: 'Kettlebell Swings',
        movement_id: 1,
        sequence: 1,
        metric_type: 'reps',
        reps: 20,
        duration_seconds: 45,
        rest_seconds: 15
      },
      {
        movement: 'Box Jumps',
        movement_id: 2,
        sequence: 2,
        metric_type: 'reps',
        reps: 15,
        duration_seconds: 30,
        rest_seconds: 15
      },
      {
        movement: 'Battle Ropes',
        movement_id: 3,
        sequence: 3,
        metric_type: 'time',
        duration_seconds: 30,
        rest_seconds: 15
      },
      {
        movement: 'Medicine Ball Slams',
        movement_id: 4,
        sequence: 4,
        metric_type: 'reps',
        reps: 12,
        duration_seconds: 30,
        rest_seconds: 15
      }
    ]
  }
};

export function SessionPopupDemo() {
  const [selectedSession, setSelectedSession] = React.useState<Session>(sampleSession);
  const [showSettings, setShowSettings] = React.useState(false);
  const [deviceView, setDeviceView] = React.useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const { showSessionDetails } = useSessionDetailPopup();

  const sessions = [sampleSession, errorSession, minimalSession, circuitSession];

  const handleStartSession = (session: Session) => {
    console.log('Starting session:', session.id);
    alert(`Starting session: Day ${session.day_number} - ${session.session_type}`);
  };

  const handleEditSession = (session: Session) => {
    console.log('Editing session:', session.id);
    alert(`Editing session: Day ${session.day_number} - ${session.session_type}`);
  };

  const handleViewDetails = (session: Session) => {
    showSessionDetails(session);
  };

  return (
    <div className={cn(
      "min-h-screen bg-background p-6",
      deviceView === 'mobile' && 'max-w-full px-4',
      deviceView === 'tablet' && 'max-w-3xl mx-auto',
      deviceView === 'desktop' && 'max-w-7xl mx-auto'
    )}>
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Session Popup Demo</h1>
            <p className="text-muted-foreground">
              Test the session detail popup with different scenarios and device views
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Device View Selector */}
            <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-1">
              <button
                onClick={() => setDeviceView('mobile')}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  deviceView === 'mobile' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                )}
                title="Mobile View"
              >
                <Smartphone className="h-4 w-4" />
              </button>
              <button
                onClick={() => setDeviceView('tablet')}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  deviceView === 'tablet' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                )}
                title="Tablet View"
              >
                <Tablet className="h-4 w-4" />
              </button>
              <button
                onClick={() => setDeviceView('desktop')}
                className={cn(
                  "p-2 rounded-md transition-colors",
                  deviceView === 'desktop' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                )}
                title="Desktop View"
              >
                <Monitor className="h-4 w-4" />
              </button>
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-2"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Device Info */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {deviceView === 'mobile' && <Smartphone className="h-5 w-5" />}
              {deviceView === 'tablet' && <Tablet className="h-5 w-5" />}
              {deviceView === 'desktop' && <Monitor className="h-5 w-5" />}
              Current View: {deviceView.charAt(0).toUpperCase() + deviceView.slice(1)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Responsive layout adaptation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Touch-friendly interactions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>Optimized for {deviceView} screen size</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Panel */}
        {showSettings && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Popup Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SessionPopupSettingsPanel
                onClose={() => setShowSettings(false)}
                onSave={(settings) => {
                  console.log('Settings saved:', settings);
                  setShowSettings(false);
                }}
              />
            </CardContent>
          </Card>
        )}

        {/* Session Selector */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Test Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => setSelectedSession(session)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-colors",
                    selectedSession.id === session.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50 hover:bg-muted/30"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Day {session.day_number} - {session.session_type}</div>
                      <div className="text-sm text-muted-foreground">
                        {session.estimated_duration_minutes}min • {session.intent_tags?.join(', ')}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {session.generation_status === GenerationStatus.FAILED && (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                      )}
                      <Badge variant="outline" size="sm">
                        {session.generation_status}
                      </Badge>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Test Session Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Session Card Component</span>
              <Badge variant="outline">Interactive Demo</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <p className="text-sm text-muted-foreground mb-3">
                Click "View Details" to open the session popup. Test different interactions:
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-xs">
                  <Eye className="h-3 w-3 mr-1" />
                  View Details
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  <Play className="h-3 w-3 mr-1" />
                  Start Session
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Hover effects
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  Expandable sections
                </Badge>
              </div>
            </div>
            
            <div className="max-w-md mx-auto">
              <SessionCardEnhanced
                session={selectedSession}
                onStartSession={() => handleStartSession(selectedSession)}
                onEditSession={() => handleEditSession(selectedSession)}
                onViewDetails={() => handleViewDetails(selectedSession)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => handleViewDetails(selectedSession)}
                className="flex items-center gap-2"
              >
                <Eye className="h-4 w-4" />
                View Session Details
              </Button>
              
              <Button
                variant="outline"
                onClick={() => handleStartSession(selectedSession)}
                className="flex items-center gap-2"
              >
                <Play className="h-4 w-4" />
                Start Session
              </Button>
              
              <Button
                variant="ghost"
                onClick={() => {
                  // Reset to sample session
                  setSelectedSession(sampleSession);
                }}
                className="flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Reset to Sample
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Popup Modal */}
      <SessionDetailPopupWrapper
        onStartSession={() => handleStartSession(selectedSession)}
        onEditSession={() => handleEditSession(selectedSession)}
      />
    </div>
  );
}

export default SessionPopupDemo;