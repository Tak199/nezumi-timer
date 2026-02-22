export type Phase = "idle" | "focusing" | "breaking" | "paused";

export interface TimerState {
  phase: Phase;
  pausedFrom: "focusing" | "breaking";
  remainingSeconds: number;
  focusMinutes: number;
  breakMinutes: number;
  completedSessions: number;
}

export interface TimerControls {
  state: TimerState;
  progress: number;
  start: () => void;
  pause: () => void;
  reset: () => void;
  setFocusMinutes: (min: number) => void;
  setBreakMinutes: (min: number) => void;
}