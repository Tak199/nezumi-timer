import type { PhaseTheme } from "@/lib/theme";
import { CRUMBS_DATA, CRUMB_OPACITY_MIN, CRUMB_OPACITY_MAX } from "@/lib/theme";

interface Props {
  edgeX: number;
  crumbCount: number;
  theme: PhaseTheme;
}

export default function Crumbs({ edgeX, crumbCount, theme }: Props) {
  const range = CRUMB_OPACITY_MAX - CRUMB_OPACITY_MIN;
  return (
    <>
      {CRUMBS_DATA.slice(0, crumbCount).map((c, i) => (
        <circle
          key={`cr${i}`}
          cx={edgeX + c.dx}
          cy={c.dy}
          r={c.r}
          fill={theme.crumb}
          opacity={CRUMB_OPACITY_MIN + range * (((i * 7 + 3) % 10) / 10)}
        />
      ))}
    </>
  );
}