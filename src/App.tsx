import React, { useState, useEffect, useMemo, useRef } from 'react';
import './app.css';
import { playRestCompleteChime, primeAudio } from './sound';

// ============================================================================
// STRICT TYPESCRIPT INTERFACES & TYPES
// ============================================================================
export type WorkoutId = 'A1' | 'B1' | 'A2' | 'B2';
export type WeightUnit = 'lb' | 'lb/hand' | 'BW';
export type MainTab = 'WORKOUT' | 'HISTORY';

export interface ExerciseTemplate {
  id: string;
  name: string;
  sets: number;
  targetReps: string;
  defaultReps: number;
  restSeconds: number;
  defaultWeight: number;
  unit: WeightUnit;
  setup: string;
  step: number;
}

export interface WorkoutTemplate {
  id: WorkoutId;
  title: string;
  subtitle: string;
  accentColor: string;
  exercises: ExerciseTemplate[];
}

export interface SetLog {
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface RecordedSetLog extends SetLog {
  isPR: boolean;
}

export interface RecordedExercise {
  id: string;
  name: string;
  setup: string;
  unit: WeightUnit;
  sets: RecordedSetLog[];
}

export interface WorkoutSession {
  id: string;
  workoutId: WorkoutId;
  workoutTitle: string;
  completedAt: string;
  durationSeconds: number;
  totalSetsCompleted: number;
  totalVolume: number;
  prCount: number;
  exercises: RecordedExercise[];
}

export type WorkoutDraftMap = Record<string, SetLog[]>;
export type AllDraftsState = Partial<Record<WorkoutId, WorkoutDraftMap>>;

interface RestTimerState {
  active: boolean;
  remaining: number;
  total: number;
  exerciseName: string;
}

interface PlateToken {
  label: string;
  bg: string;
  fg: string;
  border: string;
}

interface IconProps {
  size?: number;
}

// ============================================================================
// INLINE SVG ICON COMPONENTS (ZERO EXTERNAL DEPENDENCIES)
// ============================================================================
const IconDumbbell: React.FC<IconProps> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6.5 6.5 11 11" />
    <path d="m21 21-1-1" />
    <path d="m3 3 1 1" />
    <path d="m18 22 4-4" />
    <path d="m2 6 4-4" />
    <path d="m3 10 7-7" />
    <path d="m14 21 7-7" />
  </svg>
);

const IconTimer: React.FC<IconProps> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="10" x2="14" y1="2" y2="2" />
    <line x1="12" x2="15" y1="14" y2="11" />
    <circle cx="12" cy="14" r="8" />
  </svg>
);

const IconCheck: React.FC<IconProps> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconPlay: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
);

const IconPause: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </svg>
);

const IconReset: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const IconTrophy: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

const IconDownload: React.FC<IconProps> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

const IconHistory: React.FC<IconProps> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M12 7v5l4 2" />
  </svg>
);

const IconPlus: React.FC<IconProps> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="12" x2="12" y1="5" y2="19" />
    <line x1="5" x2="19" y1="12" y2="12" />
  </svg>
);

const IconMinus: React.FC<IconProps> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <line x1="5" x2="19" y1="12" y2="12" />
  </svg>
);

const IconTrash: React.FC<IconProps> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

const IconSkip: React.FC<IconProps> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="5 4 15 12 5 20 5 4" />
    <line x1="19" x2="19" y1="5" y2="19" />
  </svg>
);

// ============================================================================
// CONSTANTS & PRE-LOADED 45-MINUTE PUSH PULL LEGS WORKOUT DATA
// ============================================================================
const STORAGE_HISTORY_KEY = 'ppl45_history_standalone_v1';
const STORAGE_DRAFTS_KEY = 'ppl45_drafts_standalone_v1';
const WORKOUT_IDS: WorkoutId[] = ['A1', 'B1', 'A2', 'B2'];
const SESSION_TARGET_SECONDS = 45 * 60; // 45:00

const WORKOUT_PROGRAM: Record<WorkoutId, WorkoutTemplate> = {
  A1: {
    id: 'A1',
    title: 'Workout A1: Push + Squat',
    subtitle: 'Anterior Quads & Vertical Press',
    accentColor: '#3b82f6',
    exercises: [
      {
        id: 'a1-ex1',
        name: 'Barbell Front Squat',
        sets: 4,
        targetReps: '6-8',
        defaultReps: 6,
        restSeconds: 120,
        defaultWeight: 175,
        unit: 'lb',
        setup: 'Bar + Blue, 2×White',
        step: 5,
      },
      {
        id: 'a1-ex2',
        name: 'Standing Overhead Press',
        sets: 4,
        targetReps: '6-8',
        defaultReps: 6,
        restSeconds: 90,
        defaultWeight: 105,
        unit: 'lb',
        setup: 'Bar + Green, Red',
        step: 5,
      },
      {
        id: 'a1-ex3',
        name: 'Superset A: DB Walking Lunge',
        sets: 4,
        targetReps: '12',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 35,
        unit: 'lb/hand',
        setup: '35 lb DBs',
        step: 5,
      },
      {
        id: 'a1-ex4',
        name: 'Superset B: Deficit Push-Up',
        sets: 4,
        targetReps: '12-15',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 0,
        unit: 'BW',
        setup: 'Bodyweight',
        step: 5,
      },
    ],
  },
  B1: {
    id: 'B1',
    title: 'Workout B1: Pull + Hinge',
    subtitle: 'Posterior Hamstrings & Vertical Pull',
    accentColor: '#10b981',
    exercises: [
      {
        id: 'b1-ex1',
        name: 'Barbell Romanian Deadlift',
        sets: 4,
        targetReps: '6-8',
        defaultReps: 6,
        restSeconds: 120,
        defaultWeight: 185,
        unit: 'lb',
        setup: 'Bar + Blue, Green',
        step: 5,
      },
      {
        id: 'b1-ex2',
        name: 'Weighted or Strict Pull-Ups',
        sets: 4,
        targetReps: '6-10',
        defaultReps: 6,
        restSeconds: 90,
        defaultWeight: 0,
        unit: 'BW',
        setup: 'Bodyweight',
        step: 5,
      },
      {
        id: 'b1-ex3',
        name: 'Superset A: Single-Leg Glute Bridge',
        sets: 4,
        targetReps: '12/side',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 0,
        unit: 'BW',
        setup: 'Bodyweight',
        step: 5,
      },
      {
        id: 'b1-ex4',
        name: 'Superset B: Bent-Over DB Row',
        sets: 4,
        targetReps: '12',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 45,
        unit: 'lb/hand',
        setup: '45 lb DBs',
        step: 5,
      },
    ],
  },
  A2: {
    id: 'A2',
    title: 'Workout A2: Push + Split',
    subtitle: 'Unilateral Quads & Incline Press',
    accentColor: '#8b5cf6',
    exercises: [
      {
        id: 'a2-ex1',
        name: 'DB Bulgarian Split Squat',
        sets: 4,
        targetReps: '8-10/leg',
        defaultReps: 8,
        restSeconds: 120,
        defaultWeight: 45,
        unit: 'lb/hand',
        setup: '45 lb DBs',
        step: 5,
      },
      {
        id: 'a2-ex2',
        name: 'Incline DB Bench Press',
        sets: 4,
        targetReps: '8-10',
        defaultReps: 8,
        restSeconds: 90,
        defaultWeight: 60,
        unit: 'lb/hand',
        setup: '60 lb DBs',
        step: 5,
      },
      {
        id: 'a2-ex3',
        name: 'Superset A: DB Goblet Squat',
        sets: 4,
        targetReps: '12',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 55,
        unit: 'lb',
        setup: '55 lb single DB',
        step: 5,
      },
      {
        id: 'a2-ex4',
        name: 'Superset B: DB Lateral Raise',
        sets: 4,
        targetReps: '15',
        defaultReps: 15,
        restSeconds: 75,
        defaultWeight: 15,
        unit: 'lb/hand',
        setup: '15 lb DBs',
        step: 2.5,
      },
    ],
  },
  B2: {
    id: 'B2',
    title: 'Workout B2: Pull + Power',
    subtitle: 'Explosive Pull & Mid-Back Row',
    accentColor: '#f59e0b',
    exercises: [
      {
        id: 'b2-ex1',
        name: 'Hang Power Clean',
        sets: 4,
        targetReps: '4-5',
        defaultReps: 4,
        restSeconds: 120,
        defaultWeight: 145,
        unit: 'lb',
        setup: 'Bar + Blue, Red',
        step: 5,
      },
      {
        id: 'b2-ex2',
        name: 'Chest-Supported DB Row',
        sets: 4,
        targetReps: '8-10',
        defaultReps: 8,
        restSeconds: 90,
        defaultWeight: 55,
        unit: 'lb/hand',
        setup: '55 lb DBs',
        step: 5,
      },
      {
        id: 'b2-ex3',
        name: 'Superset A: Staggered DB RDL',
        sets: 4,
        targetReps: '12',
        defaultReps: 12,
        restSeconds: 0,
        defaultWeight: 40,
        unit: 'lb/hand',
        setup: '40 lb DBs',
        step: 5,
      },
      {
        id: 'b2-ex4',
        name: 'Superset B: DB Rear Delt Fly',
        sets: 4,
        targetReps: '12',
        defaultReps: 12,
        restSeconds: 75,
        defaultWeight: 15,
        unit: 'lb/hand',
        setup: '15 lb DBs',
        step: 2.5,
      },
    ],
  },
};

// ============================================================================
// EMBEDDED MATERIAL 3 DARK-MODE STYLESHEET
// ============================================================================


// ============================================================================
// HELPER UTILITIES
// ============================================================================
function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function parsePlateBadges(setup: string): PlateToken[] {
  const tokens: PlateToken[] = [];
  const matches = setup.match(
    /(\d+\s*[×x]\s*)?(Blue|Yellow|Green|White|Red)/gi
  );
  if (!matches) return tokens;

  matches.forEach((raw) => {
    const lower = raw.toLowerCase();
    if (lower.includes('blue')) {
      tokens.push({
        label: raw,
        bg: '#2563eb',
        fg: '#ffffff',
        border: '#60a5fa',
      });
    } else if (lower.includes('yellow')) {
      tokens.push({
        label: raw,
        bg: '#eab308',
        fg: '#0f172a',
        border: '#fde047',
      });
    } else if (lower.includes('green')) {
      tokens.push({
        label: raw,
        bg: '#16a34a',
        fg: '#ffffff',
        border: '#4ade80',
      });
    } else if (lower.includes('white')) {
      tokens.push({
        label: raw,
        bg: '#f8fafc',
        fg: '#0f172a',
        border: '#cbd5e1',
      });
    } else if (lower.includes('red')) {
      tokens.push({
        label: raw,
        bg: '#dc2626',
        fg: '#ffffff',
        border: '#f87171',
      });
    }
  });

  return tokens;
}

function buildInitialDraft(
  workoutId: WorkoutId,
  historySessions: WorkoutSession[]
): WorkoutDraftMap {
  const workout = WORKOUT_PROGRAM[workoutId];
  const matching = historySessions
    .filter((s) => s.workoutId === workoutId)
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
    );
  const previousSession = matching[0] ?? null;

  const draft: WorkoutDraftMap = {};
  workout.exercises.forEach((ex) => {
    const prevExercise = previousSession?.exercises.find(
      (item) => item.id === ex.id
    );
    draft[ex.id] = Array.from({ length: ex.sets }, (_, idx): SetLog => {
      const prevSet = prevExercise?.sets[idx];
      return {
        setNumber: idx + 1,
        weight:
          prevSet !== undefined && typeof prevSet.weight === 'number'
            ? prevSet.weight
            : ex.defaultWeight,
        reps:
          prevSet !== undefined && typeof prevSet.reps === 'number'
            ? prevSet.reps
            : ex.defaultReps,
        completed: false,
      };
    });
  });

  return draft;
}

function loadHistoryFromStorage(): WorkoutSession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WorkoutSession[]) : [];
  } catch {
    return [];
  }
}

function loadDraftsFromStorage(): AllDraftsState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_DRAFTS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as AllDraftsState)
      : {};
  } catch {
    return {};
  }
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export function App(): React.JSX.Element {
  // Persisted State
  const [sessions, setSessions] = useState<WorkoutSession[]>(() =>
    loadHistoryFromStorage()
  );
  const [drafts, setDrafts] = useState<AllDraftsState>(() =>
    loadDraftsFromStorage()
  );

  // Navigation State
  const [mainTab, setMainTab] = useState<MainTab>('WORKOUT');
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<WorkoutId>('A1');

  // 45:00 Session Countdown Timer State
  const [sessionRemaining, setSessionRemaining] = useState<number>(
    SESSION_TARGET_SECONDS
  );
  const [sessionRunning, setSessionRunning] = useState<boolean>(false);
  const sessionIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  // Automatic Rest Timer Banner State
  const [restTimer, setRestTimer] = useState<RestTimerState>({
    active: false,
    remaining: 0,
    total: 0,
    exerciseName: '',
  });
  const restIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Superset 0s Notice & Save Confirmation Banner State
  const [supersetNotice, setSupersetNotice] = useState<boolean>(false);
  const [savedBannerText, setSavedBannerText] = useState<string | null>(null);

  // Persist history and active drafts to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_HISTORY_KEY,
        JSON.stringify(sessions)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DRAFTS_KEY, JSON.stringify(drafts));
    } catch {
      // Ignore storage quota errors
    }
  }, [drafts]);

  // Clear superset 0s transition banner after 3.5 seconds
  useEffect(() => {
    if (!supersetNotice) return;
    const timer = window.setTimeout(() => setSupersetNotice(false), 3500);
    return () => window.clearTimeout(timer);
  }, [supersetNotice]);

  // 45:00 Session Countdown Effect
  useEffect(() => {
    if (!sessionRunning) {
      if (sessionIntervalRef.current !== null) {
        clearInterval(sessionIntervalRef.current);
        sessionIntervalRef.current = null;
      }
      return;
    }

    sessionIntervalRef.current = setInterval(() => {
      setSessionRemaining((prev) => prev - 1);
    }, 1000);

    return () => {
      if (sessionIntervalRef.current !== null) {
        clearInterval(sessionIntervalRef.current);
        sessionIntervalRef.current = null;
      }
    };
  }, [sessionRunning]);

  // Automatic Rest Countdown Effect
  useEffect(() => {
    if (!restTimer.active) {
      if (restIntervalRef.current !== null) {
        clearInterval(restIntervalRef.current);
        restIntervalRef.current = null;
      }
      return;
    }

    restIntervalRef.current = setInterval(() => {
      setRestTimer((prev) => {
        if (!prev.active) return prev;
        if (prev.remaining <= 1) {
          if (
            typeof navigator !== 'undefined' &&
            typeof navigator.vibrate === 'function'
          ) {
            try {
              navigator.vibrate([180, 80, 180]);
            } catch {
              // Ignore unsupported vibration
            }
          }
          playRestCompleteChime();
          return { active: false, remaining: 0, total: 0, exerciseName: '' };
        }
        return { ...prev, remaining: prev.remaining - 1 };
      });
    }, 1000);

    return () => {
      if (restIntervalRef.current !== null) {
        clearInterval(restIntervalRef.current);
        restIntervalRef.current = null;
      }
    };
  }, [restTimer.active]);

  // Active workout template & current draft
  const activeWorkout: WorkoutTemplate = WORKOUT_PROGRAM[selectedWorkoutId];

  const currentDraft: WorkoutDraftMap = useMemo(() => {
    return (
      drafts[selectedWorkoutId] ??
      buildInitialDraft(selectedWorkoutId, sessions)
    );
  }, [drafts, selectedWorkoutId, sessions]);

  // Historical best weight & best single-set volume per exercise ID for PR detection
  const historicalRecords = useMemo((): Record<
    string,
    { maxWeight: number; maxSetVolume: number }
  > => {
    const recordMap: Record<
      string,
      { maxWeight: number; maxSetVolume: number }
    > = {};
    sessions.forEach((sess) => {
      sess.exercises.forEach((ex) => {
        ex.sets.forEach((s) => {
          if (!s.completed) return;
          const setVol = s.weight * s.reps;
          const existing = recordMap[ex.id];
          if (!existing) {
            recordMap[ex.id] = { maxWeight: s.weight, maxSetVolume: setVol };
          } else {
            if (s.weight > existing.maxWeight) existing.maxWeight = s.weight;
            if (setVol > existing.maxSetVolume) existing.maxSetVolume = setVol;
          }
        });
      });
    });
    return recordMap;
  }, [sessions]);

  // Progress stats for active workout
  const progressStats = useMemo(() => {
    let completedSets = 0;
    let totalSets = 0;
    let totalVolume = 0;

    activeWorkout.exercises.forEach((ex) => {
      const sets = currentDraft[ex.id] ?? [];
      sets.forEach((s) => {
        totalSets += 1;
        if (s.completed) {
          completedSets += 1;
          totalVolume += s.weight * s.reps;
        }
      });
    });

    return { completedSets, totalSets, totalVolume };
  }, [activeWorkout, currentDraft]);

  // Check if a set represents a new Personal Record
  const checkSetIsPR = (ex: ExerciseTemplate, setRow: SetLog): boolean => {
    const prevRec = historicalRecords[ex.id];
    const setVol = setRow.weight * setRow.reps;
    if (prevRec) {
      return (
        (setRow.weight > 0 && setRow.weight > prevRec.maxWeight) ||
        (setVol > 0 && setVol > prevRec.maxSetVolume)
      );
    }
    return setRow.weight > ex.defaultWeight;
  };

  // Mutate weight or reps for a specific set
  const updateSetField = (
    workoutId: WorkoutId,
    exerciseId: string,
    setIndex: number,
    field: 'weight' | 'reps',
    rawValue: number
  ): void => {
    const cleanVal = Math.max(0, Number.isFinite(rawValue) ? rawValue : 0);
    setDrafts((prev) => {
      const base = prev[workoutId] ?? buildInitialDraft(workoutId, sessions);
      const list = base[exerciseId] ?? [];
      const updated = list.map((s, i) =>
        i === setIndex ? { ...s, [field]: cleanVal } : s
      );
      return {
        ...prev,
        [workoutId]: {
          ...base,
          [exerciseId]: updated,
        },
      };
    });
  };

  // Toggle set completion & trigger rest countdown or 0s superset notice
  const toggleSetComplete = (
    workoutId: WorkoutId,
    exercise: ExerciseTemplate,
    setIndex: number
  ): void => {
    // Prime the audio context on this user gesture so the completion
    // chime is allowed to play when the countdown reaches zero.
    primeAudio();

    const base = drafts[workoutId] ?? buildInitialDraft(workoutId, sessions);
    const list = base[exercise.id] ?? [];
    const target = list[setIndex];
    if (!target) return;

    const nextCompleted = !target.completed;

    // Auto-start 45:00 countdown when first set is checked off
    if (
      nextCompleted &&
      !sessionRunning &&
      sessionRemaining === SESSION_TARGET_SECONDS
    ) {
      setSessionRunning(true);
    }

    if (nextCompleted) {
      if (exercise.restSeconds > 0) {
        setSupersetNotice(false);
        setRestTimer({
          active: true,
          remaining: exercise.restSeconds,
          total: exercise.restSeconds,
          exerciseName: exercise.name,
        });
      } else {
        setRestTimer({
          active: false,
          remaining: 0,
          total: 0,
          exerciseName: '',
        });
        setSupersetNotice(true);
      }
    }

    const updated = list.map((s, i) =>
      i === setIndex ? { ...s, completed: nextCompleted } : s
    );

    setDrafts((prev) => ({
      ...prev,
      [workoutId]: {
        ...base,
        [exercise.id]: updated,
      },
    }));
  };

  const resetWorkoutDraft = (workoutId: WorkoutId): void => {
    setDrafts((prev) => ({
      ...prev,
      [workoutId]: buildInitialDraft(workoutId, sessions),
    }));
    setRestTimer({ active: false, remaining: 0, total: 0, exerciseName: '' });
    setSupersetNotice(false);
  };

  // Finish & Save Workout to localStorage
  const handleFinishAndSave = (): void => {
    const elapsedSeconds = SESSION_TARGET_SECONDS - sessionRemaining;
    const durationSeconds =
      elapsedSeconds > 0 ? elapsedSeconds : SESSION_TARGET_SECONDS;

    let totalSetsCompleted = 0;
    let totalVolume = 0;
    let prCount = 0;

    const recordedExercises: RecordedExercise[] = activeWorkout.exercises.map(
      (ex) => {
        const sets = (currentDraft[ex.id] ?? []).map((s): RecordedSetLog => {
          const isPR = s.completed && checkSetIsPR(ex, s);
          if (s.completed) {
            totalSetsCompleted += 1;
            totalVolume += s.weight * s.reps;
            if (isPR) prCount += 1;
          }
          return {
            setNumber: s.setNumber,
            weight: s.weight,
            reps: s.reps,
            completed: s.completed,
            isPR,
          };
        });

        return {
          id: ex.id,
          name: ex.name,
          setup: ex.setup,
          unit: ex.unit,
          sets,
        };
      }
    );

    const newSession: WorkoutSession = {
      id: `ppl45-${Date.now()}`,
      workoutId: activeWorkout.id,
      workoutTitle: activeWorkout.title,
      completedAt: new Date().toISOString(),
      durationSeconds,
      totalSetsCompleted,
      totalVolume,
      prCount,
      exercises: recordedExercises,
    };

    setSessions((prev) => [newSession, ...prev]);

    // Pre-fill next session with the logged weights and reps, unchecking sets
    setDrafts((prev) => {
      const nextDraft: WorkoutDraftMap = {};
      activeWorkout.exercises.forEach((ex) => {
        const sets = prev[activeWorkout.id]?.[ex.id] ?? [];
        nextDraft[ex.id] = sets.map((s) => ({
          ...s,
          completed: false,
        }));
      });
      return {
        ...prev,
        [activeWorkout.id]: nextDraft,
      };
    });

    setSessionRunning(false);
    setSessionRemaining(SESSION_TARGET_SECONDS);
    setRestTimer({ active: false, remaining: 0, total: 0, exerciseName: '' });
    setSupersetNotice(false);

    setSavedBannerText(
      prCount > 0
        ? `Saved ${
            activeWorkout.id
          } (${totalSetsCompleted} sets, ${prCount} new PR${
            prCount > 1 ? 's' : ''
          }!)`
        : `Saved ${activeWorkout.id} (${totalSetsCompleted} sets logged)`
    );
  };

  const handleDeleteSession = (id: string): void => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleExportCSV = (): void => {
    if (sessions.length === 0) return;

    const headers = [
      'Date',
      'Workout',
      'Duration (min)',
      'Exercise',
      'Set',
      'Weight',
      'Unit',
      'Reps',
      'Completed',
      'PR',
    ];

    const rows: string[] = [];
    sessions.forEach((sess) => {
      const dateStr = new Date(sess.completedAt).toLocaleDateString('en-US');
      const mins = Math.max(1, Math.round(sess.durationSeconds / 60));
      sess.exercises.forEach((ex) => {
        ex.sets.forEach((s) => {
          rows.push(
            [
              `"${dateStr}"`,
              `"${sess.workoutId}"`,
              String(mins),
              `"${ex.name}"`,
              String(s.setNumber),
              String(s.weight),
              `"${ex.unit}"`,
              String(s.reps),
              s.completed ? 'Yes' : 'No',
              s.isPR ? 'PR' : '',
            ].join(',')
          );
        });
      });
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `PPL45_History_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Group history sessions by date
  const groupedHistory = useMemo((): Array<[string, WorkoutSession[]]> => {
    const groups: Record<string, WorkoutSession[]> = {};
    sessions.forEach((sess) => {
      const dateKey = new Date(sess.completedAt).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(sess);
    });
    return Object.entries(groups);
  }, [sessions]);

  const isOvertime = sessionRemaining < 0;
  const formattedClock = isOvertime
    ? `+${formatClock(Math.abs(sessionRemaining))}`
    : formatClock(sessionRemaining);

  // ==========================================================================
  // RENDER
  // ==========================================================================
  return (
    <div className="app-shell">
      {/* ====================================================================
          STICKY TOP APP BAR + 45:00 COUNTDOWN CLOCK
         ==================================================================== */}
      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="brand-group">
            <div className="brand-icon">
              <IconDumbbell size={20} />
            </div>
            <div>
              <h1 className="brand-title">PPL 45</h1>
              <p className="brand-sub">Club Fit Briarcliff • 4-Day Split</p>
            </div>
          </div>

          <div
            className={`session-timer-pill ${
              isOvertime ? 'overtime' : sessionRunning ? 'running' : ''
            }`}
          >
            <div
              className="clock-readout"
              title="45:00 Working Session Countdown"
            >
              <IconTimer size={15} />
              <span>{formattedClock}</span>
            </div>

            <button
              type="button"
              className="timer-icon-btn primary"
              onClick={() => setSessionRunning((r) => !r)}
              aria-label={
                sessionRunning
                  ? 'Pause 45 minute timer'
                  : 'Start 45 minute timer'
              }
            >
              {sessionRunning ? (
                <IconPause size={13} />
              ) : (
                <IconPlay size={13} />
              )}
            </button>

            <button
              type="button"
              className="timer-icon-btn"
              onClick={() => {
                setSessionRunning(false);
                setSessionRemaining(SESSION_TARGET_SECONDS);
              }}
              aria-label="Reset 45 minute timer"
              title="Reset 45:00 Clock"
            >
              <IconReset size={13} />
            </button>
          </div>
        </div>

        {/* Automatic Rest Countdown Banner */}
        {restTimer.active && (
          <div className="rest-banner">
            <div className="rest-banner-inner">
              <div className="rest-info">
                <div className="rest-time-row">
                  <span className="rest-countdown">
                    {formatClock(restTimer.remaining)}
                  </span>
                  <span className="rest-tag">Rest Countdown</span>
                </div>
                <p className="rest-ex-name">{restTimer.exerciseName}</p>
              </div>

              <div className="rest-actions">
                <button
                  type="button"
                  className="rest-btn"
                  onClick={() =>
                    setRestTimer((prev) => ({
                      ...prev,
                      remaining: prev.remaining + 15,
                      total: prev.total + 15,
                    }))
                  }
                >
                  +15s
                </button>
                <button
                  type="button"
                  className="rest-btn skip"
                  onClick={() =>
                    setRestTimer({
                      active: false,
                      remaining: 0,
                      total: 0,
                      exerciseName: '',
                    })
                  }
                >
                  <IconSkip size={13} />
                  Skip
                </button>
              </div>
            </div>

            <div className="rest-progress-track">
              <div
                className="rest-progress-fill"
                style={{
                  width: `${
                    restTimer.total > 0
                      ? Math.min(
                          100,
                          Math.round(
                            (restTimer.remaining / restTimer.total) * 100
                          )
                        )
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Superset 0s Transition Notice */}
        {supersetNotice && !restTimer.active && (
          <div className="superset-banner">
            0s Superset — Go straight to next exercise!
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN CONTENT CONTAINER
         ==================================================================== */}
      <main className="main-container">
        {mainTab === 'WORKOUT' ? (
          <>
            {/* Save Confirmation Banner */}
            {savedBannerText && (
              <div className="saved-banner">
                <span>{savedBannerText}</span>
                <div className="saved-banner-actions">
                  <button
                    type="button"
                    className="banner-link-btn"
                    onClick={() => {
                      setSavedBannerText(null);
                      setMainTab('HISTORY');
                    }}
                  >
                    View History
                  </button>
                  <button
                    type="button"
                    className="banner-link-btn"
                    onClick={() => setSavedBannerText(null)}
                    aria-label="Dismiss confirmation"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Workout Selector Pills (A1, B1, A2, B2) */}
            <div
              className="day-selector"
              role="tablist"
              aria-label="Choose workout day"
            >
              {WORKOUT_IDS.map((wId) => {
                const isSelected = selectedWorkoutId === wId;
                return (
                  <button
                    key={wId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`day-pill ${isSelected ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedWorkoutId(wId);
                      setSavedBannerText(null);
                    }}
                  >
                    <div className="day-pill-id">{wId}</div>
                    <div className="day-pill-label">
                      {wId === 'A1' && 'Push+Squat'}
                      {wId === 'B1' && 'Pull+Hinge'}
                      {wId === 'A2' && 'Push+Split'}
                      {wId === 'B2' && 'Pull+Power'}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Workout Summary Card */}
            <section className="hero-card">
              <div className="hero-top">
                <div>
                  <span className="hero-badge">{activeWorkout.subtitle}</span>
                  <h2 className="hero-title">{activeWorkout.title}</h2>
                </div>
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => resetWorkoutDraft(activeWorkout.id)}
                >
                  <IconReset size={12} />
                  Reset
                </button>
              </div>

              <div className="hero-stats">
                <div className="hero-stats-row">
                  <span>
                    Sets Completed:{' '}
                    <strong>
                      {progressStats.completedSets} / {progressStats.totalSets}
                    </strong>
                  </span>
                  <span>
                    Volume:{' '}
                    <strong>
                      {progressStats.totalVolume.toLocaleString()} lb
                    </strong>
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        progressStats.totalSets > 0
                          ? Math.round(
                              (progressStats.completedSets /
                                progressStats.totalSets) *
                                100
                            )
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            </section>

            {/* Exercise Cards */}
            {activeWorkout.exercises.map((exercise, exIdx) => {
              const sets = currentDraft[exercise.id] ?? [];
              const completedCount = sets.filter((s) => s.completed).length;
              const allDone = completedCount === exercise.sets;
              const plateTokens = parsePlateBadges(exercise.setup);
              const isSupersetA = exercise.name.startsWith('Superset A:');
              const isSupersetB = exercise.name.startsWith('Superset B:');

              return (
                <article
                  key={exercise.id}
                  className={`exercise-card ${allDone ? 'all-done' : ''}`}
                >
                  <div className="exercise-header">
                    <div className="exercise-title-row">
                      <div>
                        <div className="exercise-meta-top">
                          <span className="ex-index">0{exIdx + 1}</span>
                          {isSupersetA && (
                            <span className="superset-chip">SUPERSET A</span>
                          )}
                          {isSupersetB && (
                            <span className="superset-chip">SUPERSET B</span>
                          )}
                          <span className="ex-target-pill">
                            {exercise.sets} sets × {exercise.targetReps}
                          </span>
                        </div>
                        <h3 className="exercise-name">{exercise.name}</h3>
                      </div>

                      <span
                        className={`rest-chip ${
                          exercise.restSeconds === 0 ? 'zero' : ''
                        }`}
                      >
                        {exercise.restSeconds === 0
                          ? '0s rest'
                          : `${exercise.restSeconds}s rest`}
                      </span>
                    </div>

                    {/* Setup & Color-Coded Olympic Plate Badges */}
                    <div className="plate-row">
                      <span className="setup-text">{exercise.setup}</span>
                      {plateTokens.map((token, idx) => (
                        <span
                          key={`${exercise.id}-plate-${idx}`}
                          className="plate-badge"
                          style={{
                            backgroundColor: token.bg,
                            color: token.fg,
                            borderColor: token.border,
                          }}
                        >
                          {token.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Set Table Headers */}
                  <div className="set-grid-header">
                    <div>Set</div>
                    <div>
                      {exercise.unit === 'BW'
                        ? 'Load (BW / +lb)'
                        : `Weight (${exercise.unit})`}
                    </div>
                    <div>Reps</div>
                    <div>Done</div>
                  </div>

                  {/* 4 Interactive Set Rows */}
                  <div className="set-list">
                    {sets.map((setRow, sIdx) => {
                      const isPR =
                        setRow.weight > 0 && checkSetIsPR(exercise, setRow);
                      const showBWText =
                        exercise.unit === 'BW' && setRow.weight === 0;

                      return (
                        <div
                          key={setRow.setNumber}
                          className={`set-row ${
                            setRow.completed ? 'completed' : ''
                          }`}
                        >
                          {/* Set Number */}
                          <div className="set-num-cell">
                            <span className="set-num-badge">
                              {setRow.setNumber}
                            </span>
                            {isPR && <span className="live-pr-tag">PR</span>}
                          </div>

                          {/* Weight Stepper */}
                          <div className="stepper">
                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'weight',
                                  setRow.weight - exercise.step
                                )
                              }
                              aria-label="Decrease weight"
                            >
                              <IconMinus size={15} />
                            </button>

                            <div className="step-value-box">
                              {showBWText ? (
                                <span
                                  className="bw-label"
                                  onClick={() =>
                                    updateSetField(
                                      activeWorkout.id,
                                      exercise.id,
                                      sIdx,
                                      'weight',
                                      exercise.step
                                    )
                                  }
                                  title="Tap or press + to add weight"
                                >
                                  BW
                                </span>
                              ) : (
                                <input
                                  type="number"
                                  inputMode="decimal"
                                  step="any"
                                  className="step-input"
                                  value={setRow.weight}
                                  onChange={(
                                    e: React.ChangeEvent<HTMLInputElement>
                                  ) =>
                                    updateSetField(
                                      activeWorkout.id,
                                      exercise.id,
                                      sIdx,
                                      'weight',
                                      parseFloat(e.target.value)
                                    )
                                  }
                                  aria-label={`Set ${setRow.setNumber} weight`}
                                />
                              )}
                            </div>

                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'weight',
                                  setRow.weight + exercise.step
                                )
                              }
                              aria-label="Increase weight"
                            >
                              <IconPlus size={15} />
                            </button>
                          </div>

                          {/* Reps Stepper */}
                          <div className="stepper">
                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'reps',
                                  setRow.reps - 1
                                )
                              }
                              aria-label="Decrease reps"
                            >
                              <IconMinus size={14} />
                            </button>

                            <div className="step-value-box">
                              <input
                                type="number"
                                inputMode="numeric"
                                className="step-input"
                                value={setRow.reps}
                                onChange={(
                                  e: React.ChangeEvent<HTMLInputElement>
                                ) =>
                                  updateSetField(
                                    activeWorkout.id,
                                    exercise.id,
                                    sIdx,
                                    'reps',
                                    parseInt(e.target.value, 10)
                                  )
                                }
                                aria-label={`Set ${setRow.setNumber} reps`}
                              />
                            </div>

                            <button
                              type="button"
                              className="step-btn"
                              onClick={() =>
                                updateSetField(
                                  activeWorkout.id,
                                  exercise.id,
                                  sIdx,
                                  'reps',
                                  setRow.reps + 1
                                )
                              }
                              aria-label="Increase reps"
                            >
                              <IconPlus size={14} />
                            </button>
                          </div>

                          {/* Done Toggle Button */}
                          <button
                            type="button"
                            className={`done-btn ${
                              setRow.completed ? 'checked' : ''
                            }`}
                            onClick={() =>
                              toggleSetComplete(
                                activeWorkout.id,
                                exercise,
                                sIdx
                              )
                            }
                            aria-label={`Mark set ${setRow.setNumber} complete`}
                          >
                            <IconCheck size={19} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {/* Finish & Save Workout Button */}
            <button
              type="button"
              className="save-cta-btn"
              onClick={handleFinishAndSave}
            >
              <IconCheck size={20} />
              Finish & Save Workout
            </button>
          </>
        ) : (
          /* ==================================================================
              HISTORY TAB VIEW
             ================================================================== */
          <>
            <div className="history-header-card">
              <div>
                <h2 className="history-title">Workout History</h2>
                <p className="history-sub">
                  {sessions.length} completed session
                  {sessions.length === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                className="export-btn"
                onClick={handleExportCSV}
                disabled={sessions.length === 0}
              >
                <IconDownload size={15} />
                Export CSV
              </button>
            </div>

            {groupedHistory.length === 0 ? (
              <div className="empty-state">
                <IconHistory size={32} />
                <h3>No Completed Workouts Yet</h3>
                <p>
                  Log your sets in Workout A1, B1, A2, or B2 and tap{' '}
                  <strong>Finish & Save Workout</strong> to track your progress
                  and PRs here.
                </p>
              </div>
            ) : (
              groupedHistory.map(([dateLabel, daySessions]) => (
                <section key={dateLabel} className="date-group">
                  <h3 className="date-heading">{dateLabel}</h3>

                  {daySessions.map((sess) => {
                    const durationMins = Math.max(
                      1,
                      Math.round(sess.durationSeconds / 60)
                    );

                    return (
                      <article key={sess.id} className="history-card">
                        <div className="history-card-top">
                          <div>
                            <div className="history-badges">
                              <span className="workout-id-chip">
                                {sess.workoutId}
                              </span>
                              {sess.prCount > 0 && (
                                <span className="pr-badge">
                                  <IconTrophy size={12} />
                                  {sess.prCount} PR{sess.prCount > 1 ? 's' : ''}
                                </span>
                              )}
                            </div>
                            <h4 className="history-workout-name">
                              {sess.workoutTitle}
                            </h4>
                            <p className="history-metrics">
                              {durationMins} min • {sess.totalSetsCompleted}{' '}
                              sets • {sess.totalVolume.toLocaleString()} lb
                              volume
                            </p>
                          </div>

                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => handleDeleteSession(sess.id)}
                            aria-label="Delete workout session"
                            title="Delete session"
                          >
                            <IconTrash size={16} />
                          </button>
                        </div>

                        <div className="history-ex-list">
                          {sess.exercises.map((ex) => (
                            <div key={ex.id}>
                              <div className="history-ex-name">{ex.name}</div>
                              <div className="history-sets-grid">
                                {ex.sets.map((s) => (
                                  <div
                                    key={s.setNumber}
                                    className={`history-set-chip ${
                                      s.isPR
                                        ? 'pr'
                                        : !s.completed
                                        ? 'skipped'
                                        : ''
                                    }`}
                                  >
                                    <span>S{s.setNumber}</span>
                                    <span>
                                      {ex.unit === 'BW' && s.weight === 0
                                        ? 'BW'
                                        : ex.unit === 'BW'
                                        ? `BW+${s.weight}lb`
                                        : `${s.weight}lb`}{' '}
                                      × {s.reps}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </section>
              ))
            )}
          </>
        )}
      </main>

      {/* ====================================================================
          MATERIAL 3 BOTTOM NAVIGATION BAR (WORKOUT / HISTORY)
         ==================================================================== */}
      <nav className="bottom-nav" aria-label="Main navigation">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className={`nav-tab ${mainTab === 'WORKOUT' ? 'active' : ''}`}
            onClick={() => setMainTab('WORKOUT')}
          >
            <div className="nav-pill">
              <IconDumbbell size={18} />
            </div>
            <span className="nav-label">Workout</span>
          </button>

          <button
            type="button"
            className={`nav-tab ${mainTab === 'HISTORY' ? 'active' : ''}`}
            onClick={() => setMainTab('HISTORY')}
          >
            <div className="nav-pill">
              <IconHistory size={18} />
              {sessions.length > 0 && (
                <span className="nav-count">{sessions.length}</span>
              )}
            </div>
            <span className="nav-label">History</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
