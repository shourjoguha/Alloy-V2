import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  Dumbbell, 
  AlertTriangle,
  Play,
  Edit3,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Session, GenerationStatus } from '@/types';
import { useSessionDetailPopup } from '@/hooks/use-session-detail-popup';
import { SessionDetailPopupWrapper } from './SessionDetailPopupWrapper';

export interface SessionCardEnhancedProps {
  session: Session;
  onStartSession?: () => void;
  onEditSession?: () => void;
  onViewDetails?: () => void;
  className?: string;
  showActions?: boolean;
  showViewDetails?: boolean;
}

export function SessionCardEnhanced({
  session,
  onStartSession,
  onEditSession,
  onViewDetails,
  className,
  showActions = true,
  showViewDetails = true
}: SessionCardEnhancedProps) {
  const { showSessionDetails } = useSessionDetailPopup();
  
  const hasError = session.generation_status === GenerationStatus.FAILED;
  const totalExercises = 
    (session.warmup?.length || 0) +
    (session.main?.length || 0) +
    (session.accessory?.length || 0) +
    (session.cooldown?.length || 0) +
    (session.finisher?.exercises?.length || 0) +
    (session.finisher_circuit?.exercises.length || 0) +
    (session.circuit?.exercises.length || 0);

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails();
    } else {
      showSessionDetails(session);
    }
  };

  const handleStartSession = () => {
    if (onStartSession) {
      onStartSession();
    }
  };

  const handleEditSession = () => {
    if (onEditSession) {
      onEditSession();
    }
  };

  return (
    <>
      <Card 
        className={cn(
          "group relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.01]",
          hasError && "border-amber-500/50 bg-amber-500/5",
          className
        )}
      >
        {/* Error Banner */}
        {hasError && (
          <div className="absolute top-0 left-0 right-0 bg-amber-500/10 border-b border-amber-500/20 px-3 py-2">
            <div className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-300">
              <AlertTriangle className="h-3 w-3 flex-shrink-0" />
              <span>Generation failed - needs regeneration</span>
            </div>
          </div>
        )}

        <CardHeader className={cn("pb-3", hasError && "pt-12")}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg line-clamp-2">
                Day {session.day_number} - {session.session_type}
              </CardTitle>
              
              {session.intent_tags && session.intent_tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {session.intent_tags.slice(0, 3).map((tag, index) => (
                    <Badge key={index} variant="outline" size="sm" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {session.intent_tags.length > 3 && (
                    <Badge variant="outline" size="sm" className="text-xs">
                      +{session.intent_tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {session.generation_status && (
                <Badge 
                  variant={session.generation_status === GenerationStatus.COMPLETED ? 'default' : 'secondary'}
                  size="sm"
                  className={cn(
                    "text-xs",
                    session.generation_status === GenerationStatus.FAILED && 'bg-destructive/10 text-destructive border-destructive/20'
                  )}
                >
                  {session.generation_status}
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          {/* Duration and Exercise Count */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {session.estimated_duration_minutes || 0}min
            </span>
            <span className="flex items-center gap-1">
              <Dumbbell className="h-3 w-3" />
              {totalExercises} exercises
            </span>
          </div>

          {/* Quick Preview */}
          <div className="space-y-2 mb-4">
            {session.warmup && session.warmup.length > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-yellow-600 dark:text-yellow-400">Warmup:</span> {session.warmup.length} exercises
              </div>
            )}
            {session.main && session.main.length > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-primary">Main:</span> {session.main.length} exercises
              </div>
            )}
            {session.accessory && session.accessory.length > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-green-600 dark:text-green-400">Accessory:</span> {session.accessory.length} exercises
              </div>
            )}
            {(session.finisher?.exercises?.length || 0) > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-orange-600 dark:text-orange-400">Finisher:</span> {session.finisher!.exercises!.length} exercises
              </div>
            )}
            {(session.circuit?.exercises.length || 0) > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-purple-600 dark:text-purple-400">Circuit:</span> {session.circuit!.exercises.length} exercises
              </div>
            )}
            {session.cooldown && session.cooldown.length > 0 && (
              <div className="text-xs text-muted-foreground">
                <span className="font-medium text-blue-600 dark:text-blue-400">Cooldown:</span> {session.cooldown.length} exercises
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {showActions && (
            <div className="flex gap-2">
              {showViewDetails && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleViewDetails}
                  className="flex-1"
                >
                  <Eye className="h-3 w-3 mr-1" />
                  View Details
                </Button>
              )}
              
              {onStartSession && (
                <Button
                  variant="cta"
                  size="sm"
                  onClick={handleStartSession}
                  disabled={hasError}
                  className="flex-1"
                >
                  <Play className="h-3 w-3 mr-1" />
                  Start
                </Button>
              )}
              
              {onEditSession && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleEditSession}
                  disabled={hasError}
                  className="px-2"
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}
        </CardContent>

        {/* Hover Overlay for Quick Actions */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 pointer-events-auto">
            {showViewDetails && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleViewDetails}
                className="flex-1 bg-card/90 backdrop-blur-sm"
              >
                <Eye className="h-3 w-3 mr-1" />
                Quick View
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Popup Modal */}
      <SessionDetailPopupWrapper
        onStartSession={handleStartSession}
        onEditSession={handleEditSession}
      />
    </>
  );
}

export default SessionCardEnhanced;