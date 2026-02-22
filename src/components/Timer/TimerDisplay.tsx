import type { PhaseTheme } from "@/lib/theme";

interface Props {
  remainingSeconds: number;
  theme: PhaseTheme;
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function TimerDisplay({ remainingSeconds, theme }: Props) {
  return (
    <span
      className="text-6xl font-bold tabular-nums tracking-tight"
      style={{
        color: theme.text,
        fontFamily: "'Nunito', system-ui, sans-serif",
        transition: "color 0.5s",
      }}
    >
      {fmt(remainingSeconds)}
    </span>
  );
}