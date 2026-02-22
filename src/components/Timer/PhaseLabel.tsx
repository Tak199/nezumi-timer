import type { Phase } from "@/types/timer";
import type { PhaseTheme } from "@/lib/theme";
import { PHASE_LABELS } from "@/lib/theme";

interface Props {
  phase: Phase;
  theme: PhaseTheme;
}

export default function PhaseLabel({ phase, theme }: Props) {
  const { emoji, text } = PHASE_LABELS[phase];
  return (
    <div
      className="flex items-center gap-2 px-5 py-2 rounded-full text-base font-bold"
      style={{
        backgroundColor: theme.accentLight,
        color: theme.text,
        transition: "all 0.5s ease",
      }}
    >
      <span className="text-xl">{emoji}</span>
      <span>{text}</span>
    </div>
  );
}