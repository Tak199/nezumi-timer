import { useState, useRef, useCallback, useEffect } from "react";
import type { TimerState, TimerControls } from "@/types/timer";
import {
  DEFAULT_FOCUS_MINUTES,
  DEFAULT_BREAK_MINUTES,
  TICK_INTERVAL_MS,
} from "@/lib/theme";

const toSec = (min: number) => min * 60;

function createInitialState(
  focusMin = DEFAULT_FOCUS_MINUTES,
  breakMin = DEFAULT_BREAK_MINUTES
): TimerState {
  return {
    phase: "idle",
    pausedFrom: "focusing",
    remainingSeconds: toSec(focusMin),
    focusMinutes: focusMin,
    breakMinutes: breakMin,
    completedSessions: 0,
  };
}

export function useTimer(): TimerControls {
  const [state, setState] = useState<TimerState>(createInitialState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pendingSwitchRef = useRef(false);

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.phase !== "focusing" && prev.phase !== "breaking") return prev;

      if (pendingSwitchRef.current) {
        pendingSwitchRef.current = false;
        if (prev.phase === "focusing") {
          return {
            ...prev,
            phase: "breaking",
            pausedFrom: "breaking",
            remainingSeconds: toSec(prev.breakMinutes),
            completedSessions: prev.completedSessions + 1,
          };
        }
        return {
          ...prev,
          phase: "focusing",
          pausedFrom: "focusing",
          remainingSeconds: toSec(prev.focusMinutes),
        };
      }

      const next = prev.remainingSeconds - 1;
      if (next > 0) return { ...prev, remainingSeconds: next };

      pendingSwitchRef.current = true;
      return { ...prev, remainingSeconds: 0 };
    });
  }, []);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    pendingSwitchRef.current = false;
    intervalRef.current = setInterval(tick, TICK_INTERVAL_MS);
  }, [tick]);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    pendingSwitchRef.current = false;
  }, []);

  useEffect(() => () => stopInterval(), [stopInterval]);

  const start = useCallback(() => {
    setState((prev) => {
      if (prev.phase === "idle") {
        return {
          ...prev,
          phase: "focusing",
          pausedFrom: "focusing",
          remainingSeconds: toSec(prev.focusMinutes),
        };
      }
      if (prev.phase === "paused") {
        return { ...prev, phase: prev.pausedFrom };
      }
      return prev;
    });
    startInterval();
  }, [startInterval]);

  const pause = useCallback(() => {
    setState((prev) => {
      if (prev.phase === "focusing" || prev.phase === "breaking") {
        return { ...prev, phase: "paused", pausedFrom: prev.phase };
      }
      return prev;
    });
    stopInterval();
  }, [stopInterval]);

  const reset = useCallback(() => {
    stopInterval();
    setState((prev) =>
      createInitialState(prev.focusMinutes, prev.breakMinutes)
    );
  }, [stopInterval]);

  const setFocusMinutes = useCallback(
    (min: number) => {
      stopInterval();
      setState((prev) => ({
        ...createInitialState(min, prev.breakMinutes),
        completedSessions: prev.completedSessions,
      }));
    },
    [stopInterval]
  );

  const setBreakMinutes = useCallback(
    (min: number) => {
      stopInterval();
      setState((prev) => ({
        ...createInitialState(prev.focusMinutes, min),
        completedSessions: prev.completedSessions,
      }));
    },
    [stopInterval]
  );

  const totalSeconds =
    state.phase === "breaking" || state.pausedFrom === "breaking"
      ? toSec(state.breakMinutes)
      : toSec(state.focusMinutes);

  const progress =
    state.phase === "idle" ? 0 : 1 - state.remainingSeconds / totalSeconds;

  return {
    state,
    progress,
    start,
    pause,
    reset,
    setFocusMinutes,
    setBreakMinutes,
  };
}   