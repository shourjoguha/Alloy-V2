# Fix Plan: Three Bugs Causing Short Session Durations

## Bug 1: Hardcoded Session Duration (Priority: CRITICAL)
**File**: `app/services/session_generator.py`
**Lines**: 1075, 2514

**Fix**: Replace hardcoded `session_duration_minutes=60` with actual program setting:
```python
session_duration_minutes=session_context.get("program", {}).get("max_session_duration", 60)
```

---

## Bug 2: Unrealistic Movement Duration (Priority: CRITICAL)
**File**: `app/services/greedy_optimizer.py`
**Lines**: 430-445

**Current (Wrong)**:
- Calculates: `(2 + 5) / 2 * 4 = 14 minutes` per movement
- Uses only `seconds_per_set: 4` (lifting time only, no rest)

**Fix**: Use TimeEstimationService for realistic estimates:
```python
def _calculate_movement_duration(self, movement, request: OptimizationRequestV2) -> int:
    # Use realistic time estimation including rest
    return self._time_estimation_service.estimate_exercise_time(
        sets=(self._config.or_tools.min_sets_per_movement + self._config.or_tools.max_sets_per_movement) // 2,
        reps=8,  # Default rep range
        role="main",
        intent="hypertrophy",
        metric_type="reps"
    ) // 60  # Convert to minutes
```

**Result**: 6-10 minutes per movement (realistic)

---

## Bug 3: Volume Target Integer Truncation (Priority: MEDIUM)
**File**: `app/services/session_generator.py`
**Lines**: 2339-2379 (_get_muscle_targets_for_session method)

**Current Problem**: 
- All targets = 1 set
- 20% reduction: `int(1 * 0.8) = 0` (targets become 0)
- Volume constraint effectively disabled

**Fix Options**:
1. **Option A**: Increase targets to meaningful values (5-10 sets per muscle)
2. **Option B**: Use float targets instead of int
3. **Option C**: Remove 2-movement limit and let duration constraint drive selection

**Recommended**: Option A - Increase targets to 5-8 sets per muscle (adjustable by config)

---

## Additional Improvements

### Add TimeEstimationService to GreedyOptimizer
**File**: `app/services/greedy_optimizer.py`
**Location**: __init__ method

Inject TimeEstimationService for realistic duration calculations.

### Update Volume Targets in Config
**File**: `app/config/optimization_config.yaml`

Add configurable volume targets per session type.

---

## Expected Impact After Fixes

1. **User selects 90 minutes**:
   - Before: ~4 movements, ~56 minutes (60-min cap, 14-min movements)
   - After: ~12-15 movements, 85-95 minutes (within 5% tolerance)

2. **User selects 60 minutes**:
   - Before: ~4 movements, ~56 minutes (still within cap)
   - After: ~8-10 movements, 57-63 minutes (within 5% tolerance)

3. **User selects 45 minutes**:
   - Before: ~4 movements, ~56 minutes (exceeds cap!)
   - After: ~6-7 movements, 43-47 minutes (within 5% tolerance)