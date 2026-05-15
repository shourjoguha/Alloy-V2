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
import { Session, ExerciseBlock, CircuitBlock, FinisherBlock, GenerationStatus, CircuitExercise } from '@/types';

export interface SessionDetailPopupProps {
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
}

interface CircuitSectionProps {
  circuit: CircuitBlock | FinisherBlock;
  title: string;
  icon: React.ReactNode;
  colorClass?: string;
  defaultOpen?: boolean;
}

function ExerciseRow({ exercise, index }: { exercise: ExerciseBlock; index: number }) {
  const hasRepRange = exercise.rep_range_min !== undefined && exercise.rep_range_max !== undefined;
  const hasTargetRPE = exercise.target_rpe !== undefined;
  const hasTargetRIR = exercise.target_rir !== undefined;
  const hasDuration = exercise.duration_seconds !== undefined;
  const hasRest = exercise.rest_seconds !== undefined;

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
        {index + 1}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-foreground">{exercise.movement}</h4>
          {exercise.superset_with && (
            <Badge variant="outline" size="sm" className="text-xs">
              Superset with {exercise.superset_with}
            </Badge>
          )}
        </div>
        
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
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
          
          {hasDuration && (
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
        
        {exercise.notes && (
          <div className="mt-2 p-2 rounded-md bg-accent/20 text-xs text-accent-foreground">
            <div className="flex items-start gap-1">
              <Info className="h-3 w-3 mt-0.5 flex-shrink-0" />
              <span>{exercise.notes}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ExerciseSection({ title, exercises, icon, colorClass = 'text-primary', defaultOpen = true }: ExerciseSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  
  if (!exercises || exercises.length === 0) return null;

  const totalDuration = exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0);
  const totalSets = exercises.reduce((acc, ex) => acc + (ex.sets || 0), 0);

  return (
    <Card className="border-border/60">
      <CardHeader 
        className="cursor-pointer hover:bg-muted/30 transition-colors p-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-primary/10", colorClass)}>
              {icon}
            </div>
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription className="text-xs">
                {exercises.length} exercises • {totalSets} total sets • {Math.ceil(totalDuration / 60)}min
              </CardDescription>
            </div>
          </div>
          {isOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
      </CardHeader>
      
      {isOpen && (
        <CardContent className="p-4 pt-0 space-y-3">
          {exercises.map((exercise, index) => (
            <ExerciseRow key={index} exercise={exercise} index={index} />
          ))}
        </CardContent>
      )}
    </Card>
  );
}

function CircuitSection({ circuit, title, icon, colorClass = 'text-accent-foreground', defaultOpen = true }: CircuitSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  
  // Type guard to ensure exercises exist
  if (!circuit.exercises || circuit.exercises.length === 0) return null;

  const totalDuration = circuit.exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0);
  const totalRounds = 'default_rounds' in circuit ? (circuit.default_rounds || 1) : (typeof circuit.rounds === 'string' ? parseInt(circuit.rounds) || 1 : circuit.rounds || 1);

  return (
    <Card className="border-border/60 bg-accent/10">
      <CardHeader 
        className="cursor-pointer hover:bg-accent/20 transition-colors p-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg bg-accent/20", colorClass)}>
              {icon}
            </div>
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription className="text-xs">
                {totalRounds} rounds • {circuit.exercises.length} exercises per round • {Math.ceil(totalDuration / 60)}min
              </CardDescription>
            </div>
          </div>
          {isOpen ? <ChevronDown className="h-4 w-4 text-muted-foreground" /> : <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        </div>
      </CardHeader>
      
      {isOpen && (
        <CardContent className="p-4 pt-0">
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
                  {(circuit.exercises as CircuitExercise[]).map((exercise, exerciseIndex) => (
                    <div key={exerciseIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-4 text-center">{exerciseIndex + 1}.</span>
                      <span className="font-medium text-foreground">{exercise.movement}</span>
                      {exercise.reps && <span>{exercise.reps} reps</span>}
                      {exercise.duration_seconds && <span>{Math.ceil(exercise.duration_seconds / 60)}min</span>}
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

export function SessionDetailPopup({ session, onClose, onStartSession, onEditSession, className }: SessionDetailPopupProps) {
  const [expandedNotes, setExpandedNotes] = React.useState(false);
  
  const hasError = session.generation_status === GenerationStatus.FAILED;
  const totalEstimatedDuration = session.estimated_duration_minutes || 0;
  
  // Calculate detailed duration breakdown
  const warmupDuration = session.warmup?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const mainDuration = session.main?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const accessoryDuration = session.accessory?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const finisherDuration = session.finisher?.exercises?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const finisherCircuitDuration = session.finisher_circuit?.exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const circuitDuration = session.circuit?.exercises.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  const cooldownDuration = session.cooldown?.reduce((acc, ex) => acc + (ex.duration_seconds || 0), 0) || 0;
  
  const calculatedDuration = Math.ceil(
    (warmupDuration + mainDuration + accessoryDuration + finisherDuration + finisherCircuitDuration + circuitDuration + cooldownDuration) / 60
  );

  return (
    <div className={cn("space-y-4", className)}>
      {/* Error Banner */}
      {hasError && (
        <div className="flex items-center gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-medium">Session Generation Failed</p>
            <p className="text-amber-600 dark:text-amber-400">This session needs to be regenerated</p>
          </div>
        </div>
      )}
      
      {/* Session Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-semibold text-foreground">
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
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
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
      {session.coach_notes && (
        <Card className="border-border/40">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Info className="h-4 w-4" />
              Coach Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className={cn(
              "text-sm text-muted-foreground leading-relaxed",
              !expandedNotes && session.coach_notes.length > 150 && "line-clamp-3"
            )}>
              {session.coach_notes}
            </div>
            {session.coach_notes.length > 150 && (
              <button
                onClick={() => setExpandedNotes(!expandedNotes)}
                className="mt-2 text-xs text-primary hover:text-primary/80 transition-colors"
              >
                {expandedNotes ? 'Show less' : 'Read more'}
              </button>
            )}
          </CardContent>
        </Card>
      )}
      
      {/* Exercise Sections */}
      <div className="space-y-3">
        <ExerciseSection
          title="Warmup"
          exercises={session.warmup}
          icon={<Zap className="h-4 w-4" />}
          colorClass="text-yellow-600 dark:text-yellow-400"
          defaultOpen={true}
        />
        
        <ExerciseSection
          title="Main Exercises"
          exercises={session.main}
          icon={<Dumbbell className="h-4 w-4" />}
          colorClass="text-primary"
          defaultOpen={true}
        />
        
        <ExerciseSection
          title="Accessory Work"
          exercises={session.accessory}
          icon={<Target className="h-4 w-4" />}
          colorClass="text-green-600 dark:text-green-400"
          defaultOpen={false}
        />
        
        {session.circuit && (
          <CircuitSection
            circuit={session.circuit}
            title="Circuit Training"
            icon={<Activity className="h-4 w-4" />}
            colorClass="text-purple-600 dark:text-purple-400"
            defaultOpen={true}
          />
        )}
        
        {session.finisher && (
          <CircuitSection
            circuit={session.finisher}
            title="Finisher"
            icon={<Zap className="h-4 w-4" />}
            colorClass="text-orange-600 dark:text-orange-400"
            defaultOpen={false}
          />
        )}
        
        {session.finisher_circuit && (
          <CircuitSection
            circuit={session.finisher_circuit}
            title="Finisher Circuit"
            icon={<Zap className="h-4 w-4" />}
            colorClass="text-red-600 dark:text-red-400"
            defaultOpen={false}
          />
        )}
        
        <ExerciseSection
          title="Cooldown"
          exercises={session.cooldown}
          icon={<Timer className="h-4 w-4" />}
          colorClass="text-blue-600 dark:text-blue-400"
          defaultOpen={false}
        />
      </div>
      
      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        {onStartSession && (
          <Button 
            onClick={onStartSession} 
            className="flex-1"
            variant="cta"
            disabled={hasError}
          >
            Start Session
          </Button>
        )}
        {onEditSession && (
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
    </div>
  );
}

export default SessionDetailPopup;