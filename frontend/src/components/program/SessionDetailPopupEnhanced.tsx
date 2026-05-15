import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  Dumbbell, 
  Zap, 
  Target, 
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Activity,
  Timer,
  TrendingUp,
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Session, ExerciseBlock, CircuitBlock, FinisherBlock, GenerationStatus } from '@/types';
import { 
  useSessionPopupSettingsStore,
  getSectionSpacingClass,
  getFontSizeClass,
  SessionPopupSettings
} from '@/stores/session-popup-settings-store';

export interface SessionDetailPopupEnhancedProps {
  session: Session;
  onClose?: () => void;
  onStartSession?: () => void;
  onEditSession?: () => void;
  className?: string;
}

interface ExerciseSectionProps {
  title: string;
  exercises?: ExerciseBlock[];
  icon: React.ReactNode;
  colorClass?: string;
  defaultOpen?: boolean;
  settings: SessionPopupSettings;
}

interface CircuitSectionProps {
  circuit: CircuitBlock | FinisherBlock;
  title: string;
  icon: React.ReactNode;
  colorClass?: string;
  defaultOpen?: boolean;
  settings: SessionPopupSettings;
}

function ExerciseRow({ exercise, index, settings }: { exercise: ExerciseBlock; index: number; settings: SessionPopupSettings }) {
  const hasRepRange = exercise.rep_range_min !== undefined && exercise.rep_range_max !== undefined;
  const hasTargetRPE = exercise.target_rpe !== undefined && settings.showRPEValues;
  const hasTargetRIR = exercise.target_rir !== undefined && settings.showRIRValues;
  const hasDuration = exercise.duration_seconds !== undefined;
  const hasRest = exercise.rest_seconds !== undefined && settings.showRestTimes;

  const fontSizeClass = getFontSizeClass(settings.fontSize);

  return (
    <div className={cn(
      "flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors",
      !settings.enableAnimations && "transition-none"
    )}>
      {settings.showExerciseNumbers && (
        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
          {index + 1}
        </div>
      )}
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className={cn("font-medium text-foreground", fontSizeClass)}>
            {exercise.movement}
          </h4>
          {exercise.superset_with && (
            <Badge variant="outline" size="sm" className="text-xs">
              Superset with {exercise.superset_with}
            </Badge>
          )}
        </div>
        
        <div className={cn("flex flex-wrap items-center gap-3 text-muted-foreground", fontSizeClass)}>
          {exercise.sets && (
            <span className="flex items-center gap-1">
              <Target className="h-3 w-3" />
              {exercise.sets} sets
            </span>
          )}
          
          {hasRepRange ? (
            <span>{exercise.rep_range_min}-{exercise.rep_range_max} reps</span>
          ) : exercise.reps ? (
            <span>{exercise.reps} reps</span>
          ) : null}
          
          {hasTargetRPE && (
            <span className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              RPE {exercise.target_rpe}
            </span>
          )}
          
          {hasTargetRIR && (
            <span>RIR {exercise.target_rir}</span>
          )}
          
          {hasDuration && settings.showDurationBreakdown && (
            <span className="flex items-center gap-1">
              <Timer className="h-3 w-3" />
              {Math.ceil(exercise.duration_seconds! / 60)}min
            </span>
          )}
          
          {hasRest && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {exercise.rest_seconds}s rest
            </span>
          )}
        </div>
        
        {exercise.notes && settings.showExerciseNotes && (
          <div className="mt-2 p-2 rounded-md bg-accent/20 text-accent-foreground">
            <div className={cn("flex items-start gap-1", fontSizeClass)}>
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>{exercise.notes}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ExerciseSection({ 
  title, 
  exercises, 
  icon, 
  colorClass = 'text-primary', 
  defaultOpen = true,
  settings
}: ExerciseSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen && settings.defaultSectionOpen);
  
  if (!exercises || exercises.length === 0) return null;

  const totalDuration = exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0);
  const totalSets = exercises.reduce((acc, ex) => acc + (ex.sets || 0), 0);
  const spacingClass = getSectionSpacingClass(settings.sectionSpacing);
  const fontSizeClass = getFontSizeClass(settings.fontSize);

  return (
    <Card className={cn("border-border/60", !settings.enableAnimations && "transition-none")}>
      <CardHeader 
        className={cn(
          "cursor-pointer hover:bg-muted/30 transition-colors p-4",
          !settings.enableAnimations && "transition-none"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-primary/10", colorClass)}>
              {icon}
            </div>
            <div>
              <CardTitle className={cn("text-base", fontSizeClass)}>{title}</CardTitle>
              <CardDescription className={cn("text-xs", fontSizeClass)}>
                {exercises.length} exercises • {totalSets} total sets • {Math.ceil(totalDuration / 60)}min
              </CardDescription>
            </div>
          </div>
          {isOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
      </CardHeader>
      
      {isOpen && (
        <CardContent className={cn("p-4 pt-0", spacingClass)}>
          {exercises.map((exercise, index) => (
            <ExerciseRow 
              key={index} 
              exercise={exercise} 
              index={index} 
              settings={settings}
            />
          ))}
        </CardContent>
      )}
    </Card>
  );
}

function CircuitSection({ 
  circuit, 
  title, 
  icon, 
  colorClass = 'text-accent-foreground', 
  defaultOpen = true,
  settings
}: CircuitSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen && settings.defaultSectionOpen);
  
  if (!circuit.exercises || circuit.exercises.length === 0) return null;

  const totalDuration = circuit.exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0);
  const totalRounds = 'rounds' in circuit ? (circuit.rounds as number) || 1 : 1;
  const spacingClass = getSectionSpacingClass(settings.sectionSpacing);
  const fontSizeClass = getFontSizeClass(settings.fontSize);

  return (
    <Card className={cn("border-border/60 bg-accent/10", !settings.enableAnimations && "transition-none")}>
      <CardHeader 
        className={cn(
          "cursor-pointer hover:bg-accent/20 transition-colors p-4",
          !settings.enableAnimations && "transition-none"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-accent/20", colorClass)}>
              {icon}
            </div>
            <div>
              <CardTitle className={cn("text-base", fontSizeClass)}>{title}</CardTitle>
              <CardDescription className={cn("text-xs", fontSizeClass)}>
                {totalRounds} rounds • {circuit.exercises.length} exercises per round • {Math.ceil(totalDuration / 60)}min
              </CardDescription>
            </div>
          </div>
          {isOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
      </CardHeader>
      
      {isOpen && (
        <CardContent className={cn("p-4 pt-0", spacingClass)}>
          <div className="space-y-4">
            {Array.from({ length: totalRounds }).map((_, roundIndex) => (
              <div key={roundIndex} className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <div className="w-5 h-5 rounded-full bg-accent/30 flex items-center justify-center text-xs">
                    {roundIndex + 1}
                  </div>
                  Round {roundIndex + 1}
                </div>
                
                <div className="ml-7 space-y-2">
                  {circuit.exercises?.map((exercise, exerciseIndex) => (
                    <div key={exerciseIndex} className={cn("flex items-center gap-2 text-muted-foreground", fontSizeClass)}>
                      {settings.showExerciseNumbers && (
                        <span className="w-4 text-center">{exerciseIndex + 1}.</span>
                      )}
                      <span className="font-medium text-foreground">{exercise.movement}</span>
                      {exercise.reps && <span>{exercise.reps} reps</span>}
                      {exercise.duration_seconds && settings.showDurationBreakdown && (
                        <span>{Math.ceil(exercise.duration_seconds / 60)}min</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export function SessionDetailPopupEnhanced({ 
  session, 
  onClose, 
  onStartSession, 
  onEditSession, 
  className 
}: SessionDetailPopupEnhancedProps) {
  const { settings } = useSessionPopupSettingsStore();
  const [expandedNotes, setExpandedNotes] = React.useState(false);
  
  const hasError = session.generation_status === GenerationStatus.FAILED;
  const totalEstimatedDuration = session.estimated_duration_minutes || 0;
  
  // Calculate detailed duration breakdown
  const warmupDuration = session.warmup?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const mainDuration = session.main?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const accessoryDuration = session.accessory?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const finisherDuration = session.finisher?.exercises?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const finisherCircuitDuration = session.finisher_circuit?.exercises?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const circuitDuration = session.circuit?.exercises?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const cooldownDuration = session.cooldown?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  
  const calculatedDuration = Math.ceil(
    (warmupDuration + mainDuration + accessoryDuration + finisherDuration + finisherCircuitDuration + circuitDuration + cooldownDuration) / 60
  );

  const spacingClass = getSectionSpacingClass(settings.sectionSpacing);
  const fontSizeClass = getFontSizeClass(settings.fontSize);

  return (
    <div className={cn(spacingClass, className)}>
      {/* Error Banner */}
      {hasError && (
        <div className={cn(
          "flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300",
          !settings.enableAnimations && "transition-none"
        )}>
          <AlertTriangle className="h-4 w-4 flex-shrink-0" />
          <div className={fontSizeClass}>
            <p className="font-medium">Session Generation Failed</p>
            <p className="text-amber-600 dark:text-amber-400">This session needs to be regenerated</p>
          </div>
        </div>
      )}
      
      {/* Session Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className={cn("text-xl font-semibold text-foreground", fontSizeClass)}>
              Day {session.day_number} - {session.session_type}
            </h3>
            {session.generation_status && (
              <Badge 
                variant={session.generation_status === GenerationStatus.COMPLETED ? 'default' : 'secondary'}
                size="sm"
                className={cn(
                  session.generation_status === GenerationStatus.FAILED && 'bg-destructive/10 text-destructive border-destructive/20'
                )}
              >
                {session.generation_status}
              </Badge>
            )}
          </div>
          
          {session.intent_tags && session.intent_tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {session.intent_tags.map((tag, index) => (
                <Badge key={index} variant="outline" size="sm" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          <div className={cn("flex items-center gap-4 text-muted-foreground", fontSizeClass)}>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {totalEstimatedDuration || calculatedDuration}min
            </span>
            <span className="flex items-center gap-1">
              <Activity className="h-3 w-3" />
              {session.session_type}
            </span>
            {session.session_date && (
              <span>{new Date(session.session_date).toLocaleDateString()}</span>
            )}
          </div>
        </div>
      </div>
      
      {/* Coach Notes */}
      {session.coach_notes && settings.showCoachNotes && (
        <Card className={cn("border-border/40", !settings.enableAnimations && "transition-none")}>
          <CardHeader className="p-4 pb-2">
            <CardTitle className={cn("text-sm font-medium flex items-center gap-2", fontSizeClass)}>
              <Info className="h-4 w-4" />
              Coach Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className={cn(
              "text-muted-foreground leading-relaxed",
              fontSizeClass,
              !expandedNotes && session.coach_notes.length > 150 && "line-clamp-3"
            )}>
              {session.coach_notes}
            </div>
            {session.coach_notes.length > 150 && (
              <button
                onClick={() => setExpandedNotes(!expandedNotes)}
                className={cn(
                  "mt-2 text-xs text-primary hover:text-primary/80 transition-colors",
                  !settings.enableAnimations && "transition-none"
                )}
              >
                {expandedNotes ? 'Show less' : 'Read more'}
              </button>
            )}
          </CardContent>
        </Card>
      )}
      
      {/* Exercise Sections */}
      <div className={spacingClass}>
        <ExerciseSection
          title="Warmup"
          exercises={session.warmup}
          icon={<Zap className="h-4 w-4" />}
          colorClass={settings.warmupColor}
          defaultOpen={true}
          settings={settings}
        />
        
        <ExerciseSection
          title="Main Exercises"
          exercises={session.main}
          icon={<Dumbbell className="h-4 w-4" />}
          colorClass={settings.mainColor}
          defaultOpen={true}
          settings={settings}
        />
        
        <ExerciseSection
          title="Accessory Work"
          exercises={session.accessory}
          icon={<Target className="h-4 w-4" />}
          colorClass={settings.accessoryColor}
          defaultOpen={false}
          settings={settings}
        />
        
        {session.circuit && (
          <CircuitSection
            circuit={session.circuit}
            title="Circuit Training"
            icon={<Activity className="h-4 w-4" />}
            colorClass={settings.circuitColor}
            defaultOpen={true}
            settings={settings}
          />
        )}
        
        {session.finisher && (
          <CircuitSection
            circuit={session.finisher}
            title="Finisher"
            icon={<Zap className="h-4 w-4" />}
            colorClass={settings.finisherColor}
            defaultOpen={false}
            settings={settings}
          />
        )}
        
        {session.finisher_circuit && (
          <CircuitSection
            circuit={session.finisher_circuit}
            title="Finisher Circuit"
            icon={<Zap className="h-4 w-4" />}
            colorClass={settings.finisherColor}
            defaultOpen={false}
            settings={settings}
          />
        )}
        
        <ExerciseSection
          title="Cooldown"
          exercises={session.cooldown}
          icon={<Timer className="h-4 w-4" />}
          colorClass={settings.cooldownColor}
          defaultOpen={false}
          settings={settings}
        />
      </div>
      
      {/* Action Buttons */}
      {(settings.showStartSession || settings.showEditSession) && (
        <div className="flex gap-3 pt-4">
          {settings.showStartSession && onStartSession && (
            <Button 
              onClick={onStartSession} 
              className="flex-1"
              variant="cta"
              disabled={hasError}
            >
              Start Session
            </Button>
          )}
          {settings.showEditSession && onEditSession && (
            <Button 
              onClick={onEditSession} 
              variant="outline"
              className="flex-1"
              disabled={hasError}
            >
              Edit Session
            </Button>
          )}
          {onClose && (
            <Button 
              onClick={onClose} 
              variant="ghost"
              className="flex-1"
            >
              Close
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default SessionDetailPopupEnhanced;