import type { Phase } from "@/types/timer";
import type { PhaseTheme } from "@/lib/theme";

interface Props {
  phase: Phase;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  theme: PhaseTheme;
}

export default function ActionButtons({
  phase,
  onStart,
  onPause,
  onReset,
  theme,
}: Props) {
  const isRunning = phase === "focusing" || phase === "breaking";

  return (
    <div className="flex items-center gap-4">
      {isRunning ? (
        <button
          onClick={onPause}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl shadow-lg active:scale-90 transition-all duration-150"
          style={{ backgroundColor: theme.buttonBg }}
          aria-label="一時停止"
        >
          ⏸
        </button>
      ) : (
        <button
          onClick={onStart}
          className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl shadow-lg active:scale-90 transition-all duration-150"
          style={{ backgroundColor: theme.buttonBg }}
          aria-label={phase === "paused" ? "再開" : "スタート"}
        >
          ▶
        </button>
      )}
      <button
        onClick={onReset}
        className="w-12 h-12 rounded-full flex items-center justify-center text-gray-500 text-xl bg-white shadow-md active:scale-90 transition-all duration-150 border border-gray-100"
        aria-label="リセット"
      >
        ↺
      </button>
    </div>
  );
}