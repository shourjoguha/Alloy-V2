# Fix Three Bugs Causing Short Session Durations

## Bugs to Fix:
1. **Bug 1**: Hardcoded 60-minute session duration in session_generator.py (lines 1075, 2514)
2. **Bug 2**: Unrealistic 14-minute movement duration (should be 6-10 min) in greedy_optimizer.py
3. **Bug 3**: 2-movement limit per muscle blocks proper session filling

## Implementation Plan:
- Fix Bug 1: Replace hardcoded `session_duration_minutes=60` with program.max_session_duration
- Fix Bug 2: Use TimeEstimationService for realistic movement durations
- Fix Bug 3: Remove 2-movement limit, let duration/volume constraints drive selection

## Files to Modify:
- app/services/session_generator.py (2 locations)
- app/services/greedy_optimizer.py (movement duration, 2-movement limit)

## Documentation:
- Track progress in IMPLEMENTATION_PLAN_FIX_SESSION_DURATION.md
- Update document after each phase completion
- Delete temp files only after Phase 7 complete