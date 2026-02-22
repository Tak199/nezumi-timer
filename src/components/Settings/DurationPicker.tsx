import type { PhaseTheme } from "@/lib/theme";
import { FOCUS_PRESETS, BREAK_PRESETS, THEMES } from "@/lib/theme";

interface Props {
  focusMinutes: number;
  breakMinutes: number;
  onFocusChange: (min: number) => void;
  onBreakChange: (min: number) => void;
  theme: PhaseTheme;
}

export default function DurationPicker({
  focusMinutes,
  breakMinutes,
  onFocusChange,
  onBreakChange,
  theme,
}: Props) {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      <div className="flex items-center gap-2 justify-center">
        <span
          className="text-sm font-bold w-10 text-right"
          style={{ color: theme.subtext }}
        >
          集中
        </span>
        <div className="flex gap-2">
          {FOCUS_PRESETS.map((m) => (
            <button
              key={m}
              onClick={() => onFocusChange(m)}
              className={`w-12 h-12 rounded-full text-sm font-bold transition-all duration-200 active:scale-90 ${
                focusMinutes === m
                  ? "text-white shadow-md scale-105"
                  : "bg-white text-gray-500 shadow-sm border border-gray-100"
              }`}
              style={
                focusMinutes === m
                  ? { backgroundColor: THEMES.focus.buttonBg }
                  : {}
              }
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 justify-center">
        <span
          className="text-sm font-bold w-10 text-right"
          style={{ color: theme.subtext }}
        >
          休憩
        </span>
        <div className="flex gap-2">
          {BREAK_PRESETS.map((m) => (
            <button
              key={m}
              onClick={() => onBreakChange(m)}
              className={`w-12 h-12 rounded-full text-sm font-bold transition-all duration-200 active:scale-90 ${
                breakMinutes === m
                  ? "text-white shadow-md scale-105"
                  : "bg-white text-gray-500 shadow-sm border border-gray-100"
              }`}
              style={
                breakMinutes === m
                  ? { backgroundColor: THEMES.breaking.buttonBg }
                  : {}
              }
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}