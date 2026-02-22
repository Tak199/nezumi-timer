import type { PhaseTheme } from "@/lib/theme";

interface Props {
  count: number;
  theme: PhaseTheme;
}

export default function SessionDots({ count, theme }: Props) {
  if (count === 0) return null;
  return (
    <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 shadow-sm">
      {Array.from({ length: Math.min(count, 8) }).map((_, i) => (
        <span key={i} className="text-lg">
          🧀
        </span>
      ))}
      {count > 8 && (
        <span className="text-sm font-bold" style={{ color: theme.subtext }}>
          +{count - 8}
        </span>
      )}
    </div>
  );
}