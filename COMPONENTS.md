# 📚 Component & Hook API Reference

## Components

### Stopwatch Component

**File:** `src/components/Stopwatch.jsx`

**Purpose:** Main stopwatch interface with lap tracking

**Props:** None (uses internal hooks)

**State:**
- Uses `useStopwatch` hook for all state management

**Features:**
- Start/Pause/Resume controls
- Lap recording
- Lap history display
- Reset functionality

**Example Usage:**
```jsx
import Stopwatch from './components/Stopwatch';

export default function App() {
  return <Stopwatch />;
}
```

**Key Methods:**
- `start()` - Starts the stopwatch
- `pause()` - Pauses the running stopwatch
- `resume()` - Resumes from pause
- `reset()` - Resets all data
- `addLap()` - Records a lap
- `clearLaps()` - Clears all lap records

---

### Timer Component

**File:** `src/components/Timer.jsx`

**Purpose:** Countdown timer interface with custom input

**Props:** None (uses internal hooks)

**State:**
- Uses `useTimer` hook for all state management

**Features:**
- Custom time input (H:M:S)
- Countdown display
- Validation
- Notifications
- Sound alert

**Example Usage:**
```jsx
import Timer from './components/Timer';

export default function App() {
  return <Timer />;
}
```

**Key Methods:**
- `setTime(hours, minutes, seconds)` - Sets countdown time
- `start()` - Starts the countdown
- `pause()` - Pauses the countdown
- `resume()` - Resumes from pause
- `reset()` - Resets to initial time
- `clear()` - Clears all data

---

### TimeDisplay Component

**File:** `src/components/TimeDisplay.jsx`

**Purpose:** Reusable time display with glassmorphism styling

**Props:**
```typescript
interface TimeDisplayProps {
  time: string;              // Required: Formatted time (e.g., "00:01:30:45")
  isFinished?: boolean;      // Optional: Shows completion state (default: false)
  isRunning?: boolean;       // Optional: Shows running state (default: false)
}
```

**Features:**
- Glassmorphism design
- Animated glow effect
- Status indicator
- Responsive sizing
- Color coding (blue/green/red)

**Example Usage:**
```jsx
import TimeDisplay from './components/TimeDisplay';

export default function App() {
  return (
    <TimeDisplay 
      time="00:05:30:45" 
      isRunning={true}
    />
  );
}
```

**Styling States:**
- Stopped (blue): Normal idle state
- Running (green): Active countdown/stopwatch
- Finished (red): Completion state with pulse

---

### ControlButtons Component

**File:** `src/components/ControlButtons.jsx`

**Purpose:** Reusable button group with state management

**Props:**
```typescript
interface ControlButton {
  id: string;              // Unique identifier
  label: string;           // Button text
  icon?: string;           // Optional emoji icon
  variant?: string;        // 'success' | 'danger' | 'warning' | 'secondary' | 'default'
  onClick: () => void;     // Click handler
  disabled: boolean;       // Button disabled state
  disabledReason?: string; // Tooltip text when disabled
}

interface ControlButtonsProps {
  buttons: ControlButton[]; // Array of button configs
}
```

**Features:**
- Dynamic button styling
- Disabled state handling
- Hover animations
- Color coding
- Tooltips

**Example Usage:**
```jsx
import ControlButtons from './components/ControlButtons';

const buttons = [
  {
    id: 'start',
    label: 'Start',
    icon: '▶',
    variant: 'success',
    onClick: handleStart,
    disabled: isRunning,
  },
  {
    id: 'pause',
    label: 'Pause',
    icon: '⏸',
    variant: 'warning',
    onClick: handlePause,
    disabled: !isRunning,
  },
];

export default function App() {
  return <ControlButtons buttons={buttons} />;
}
```

**Button Variants:**
- `success` - Green (Start/Resume)
- `danger` - Red (Reset)
- `warning` - Yellow (Pause)
- `secondary` - Gray (Secondary actions)
- `default` - Blue (Primary actions)

---

## Hooks

### useStopwatch

**File:** `src/hooks/useStopwatch.js`

**Purpose:** Manages stopwatch state and logic

**Returns:**
```typescript
interface UseStopwatchReturn {
  time: number;                    // Elapsed time in ms
  isRunning: boolean;              // Is stopwatch running
  laps: Array<{
    id: number;                    // Lap number
    lapTime: number;               // Time since last lap (ms)
    totalTime: number;             // Total time including all previous laps (ms)
  }>;
  start: () => void;               // Start the stopwatch
  pause: () => void;               // Pause the stopwatch
  resume: () => void;              // Resume from pause
  reset: () => void;               // Reset all data
  addLap: () => void;              // Record a lap
  clearLaps: () => void;           // Clear all laps
}
```

**Example Usage:**
```jsx
import { useStopwatch } from './hooks/useStopwatch';

export default function Component() {
  const { 
    time, 
    isRunning, 
    laps, 
    start, 
    pause, 
    reset, 
    addLap 
  } = useStopwatch();

  return (
    <div>
      <p>{formatTime(time)}</p>
      <button onClick={start}>Start</button>
      <button onClick={pause}>Pause</button>
      <button onClick={reset}>Reset</button>
      <button onClick={addLap}>Lap</button>
      
      {laps.map(lap => (
        <div key={lap.id}>
          Lap {lap.id}: {formatTime(lap.lapTime)}
        </div>
      ))}
    </div>
  );
}
```

**Behavior:**
- Starts at 0ms
- Updates every 10ms when running
- Maintains lap history
- Prevents multiple intervals
- Cleans up on unmount

---

### useTimer

**File:** `src/hooks/useTimer.js`

**Purpose:** Manages countdown timer state and logic

**Returns:**
```typescript
interface UseTimerReturn {
  hours: number;                   // Initial hours set
  minutes: number;                 // Initial minutes set
  seconds: number;                 // Initial seconds set
  remainingTime: number;           // Remaining time in ms
  isRunning: boolean;              // Is timer running
  isFinished: boolean;             // Has timer completed
  setTime: (h: number, m: number, s: number) => void;
  start: () => void;               // Start countdown
  pause: () => void;               // Pause countdown
  resume: () => void;              // Resume from pause
  reset: () => void;               // Reset to initial time
  clear: () => void;               // Clear all data
  requestNotificationPermission: () => void;
}
```

**Example Usage:**
```jsx
import { useTimer } from './hooks/useTimer';

export default function Component() {
  const {
    hours,
    minutes,
    seconds,
    remainingTime,
    isRunning,
    isFinished,
    setTime,
    start,
    pause,
    reset,
  } = useTimer();

  const handleSetTimer = () => {
    setTime(0, 5, 30); // 5 minutes 30 seconds
  };

  return (
    <div>
      <button onClick={handleSetTimer}>Set 5:30</button>
      <button onClick={start}>Start</button>
      <button onClick={pause}>Pause</button>
      <button onClick={reset}>Reset</button>
      
      {isFinished && <p>Timer finished!</p>}
      <p>{formatTime(remainingTime)}</p>
    </div>
  );
}
```

**Behavior:**
- Starts at 0ms remaining
- `setTime()` prepares the timer
- Auto-stops at 0ms
- Plays sound on completion
- Shows notification on completion
- Updates every 10ms

---

## Utility Functions

### formatTime

**File:** `src/utils/formatTime.js`

**Signature:**
```typescript
function formatTime(totalMs: number): string
```

**Purpose:** Convert milliseconds to formatted time string

**Returns:** String in format "HH:MM:SS:MS"

**Example:**
```javascript
import { formatTime } from './utils/formatTime';

formatTime(0)         // "00:00:00:00"
formatTime(1000)      // "00:00:01:00" (1 second)
formatTime(61000)     // "00:01:01:00" (1 minute 1 second)
formatTime(3661000)   // "01:01:01:00" (1 hour 1 minute 1 second)
```

---

### formatTimeFromComponents

**File:** `src/utils/formatTime.js`

**Signature:**
```typescript
function formatTimeFromComponents(
  hours: number = 0,
  minutes: number = 0,
  seconds: number = 0
): string
```

**Purpose:** Convert time components to formatted string

**Returns:** String in format "HH:MM:SS"

**Example:**
```javascript
import { formatTimeFromComponents } from './utils/formatTime';

formatTimeFromComponents(0, 0, 0)     // "00:00:00"
formatTimeFromComponents(1, 5, 30)    // "01:05:30"
formatTimeFromComponents(0, 5, 30)    // "00:05:30"
```

---

### isValidTimeInput

**File:** `src/utils/formatTime.js`

**Signature:**
```typescript
function isValidTimeInput(
  hours: number = 0,
  minutes: number = 0,
  seconds: number = 0
): boolean
```

**Purpose:** Validate time input values

**Validation Rules:**
- Hours: 0-99
- Minutes: 0-59
- Seconds: 0-59
- At least one value > 0

**Returns:** `true` if valid, `false` otherwise

**Example:**
```javascript
import { isValidTimeInput } from './utils/formatTime';

isValidTimeInput(1, 0, 0)      // true
isValidTimeInput(0, 30, 0)     // true
isValidTimeInput(0, 0, 0)      // false (no time set)
isValidTimeInput(0, 60, 0)     // false (invalid minutes)
isValidTimeInput(100, 0, 0)    // false (invalid hours)
```

---

### toMilliseconds

**File:** `src/utils/formatTime.js`

**Signature:**
```typescript
function toMilliseconds(
  hours: number = 0,
  minutes: number = 0,
  seconds: number = 0
): number
```

**Purpose:** Convert time components to milliseconds

**Returns:** Total milliseconds

**Example:**
```javascript
import { toMilliseconds } from './utils/formatTime';

toMilliseconds(0, 0, 1)     // 1000 (1 second)
toMilliseconds(0, 1, 0)     // 60000 (1 minute)
toMilliseconds(1, 0, 0)     // 3600000 (1 hour)
toMilliseconds(1, 30, 45)   // 5445000
```

---

## Advanced Usage

### Accessing Raw Time Values

```javascript
// From stopwatch
const elapsedSeconds = Math.floor(time / 1000);
const elapsedMinutes = Math.floor(time / 60000);

// From timer
const remainingSeconds = Math.floor(remainingTime / 1000);
const remainingMinutes = Math.floor(remainingTime / 60000);
```

### Custom Time Validation

```javascript
function isBusinessHours(hours) {
  return hours >= 9 && hours < 17;
}

// In timer component
const handleSetTime = () => {
  if (!isBusinessHours(new Date().getHours())) {
    setError('Timer only available during business hours');
    return;
  }
  setTime(inputHours, inputMinutes, inputSeconds);
};
```

### Extending Functionality

**Example: Add sound effects**

```javascript
// In useTimer.js
const playTickingSound = () => {
  // Same pattern as playCompletionSound
};

// Call in useEffect when counting down
if (remainingTime > 0 && isRunning) {
  playTickingSound();
}
```

**Example: Add localStorage persistence**

```javascript
// In useStopwatch
useEffect(() => {
  localStorage.setItem('stopwatch_time', time);
}, [time]);

// On mount
const savedTime = localStorage.getItem('stopwatch_time');
```

---

## Performance Tips

### Optimization Opportunities

1. **Memoization**
   ```javascript
   const memoizedTime = useMemo(
     () => formatTime(time),
     [time]
   );
   ```

2. **Callback Optimization**
   ```javascript
   const handleStart = useCallback(() => {
     start();
   }, [start]);
   ```

3. **Component Splitting**
   - Move lap history to separate component
   - Prevents re-renders of button controls

### Monitoring Performance

```javascript
// In useStopwatch.js
if (window.__DEBUG__) {
  console.time('stopwatch-render');
  // ... component code
  console.timeEnd('stopwatch-render');
}
```

---

## Testing Hooks Independently

```javascript
// Test in main.jsx or create test file
import { useStopwatch } from './hooks/useStopwatch';

function TestComponent() {
  const stopwatch = useStopwatch();
  
  return (
    <div>
      <p>Time: {stopwatch.time}ms</p>
      <p>Running: {stopwatch.isRunning ? 'Yes' : 'No'}</p>
      <button onClick={stopwatch.start}>Start</button>
      <button onClick={stopwatch.pause}>Pause</button>
      <button onClick={() => console.log(stopwatch.laps)}>
        Log Laps
      </button>
    </div>
  );
}
```

---

For more information, see:
- [README.md](README.md) - Complete documentation
- [SETUP.md](SETUP.md) - Setup guide
- Source code comments in respective files
