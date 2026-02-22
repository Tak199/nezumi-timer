import type { PhaseTheme } from "@/lib/theme";
import {
  CHEESE,
  CHEESE_HOLES,
  CHEESE_HOLE_OPACITY,
  BITE_MARKS,
} from "@/lib/theme";

interface Props {
  cheeseWidth: number;
  edgeX: number;
  midY: number;
  showBites: boolean;
  theme: PhaseTheme;
}

export default function CheeseBar({
  cheeseWidth,
  edgeX,
  midY,
  showBites,
  theme,
}: Props) {
  const { x, y, width, height, rx } = CHEESE;
  return (
    <>
      <defs>
        <mask id="cm">
          <rect
            x={x} y={y} width={cheeseWidth} height={height}
            fill="white" rx={rx} ry={rx}
          />
          {showBites &&
            BITE_MARKS.map((b, i) => (
              <circle key={i} cx={edgeX} cy={midY + b.dy} r={b.r} fill="black" />
            ))}
          {CHEESE_HOLES.map((h, i) => (
            <circle
              key={`h${i}`}
              cx={x + h.x} cy={y + h.y} r={h.r}
              fill="black" opacity={CHEESE_HOLE_OPACITY}
            />
          ))}
        </mask>
      </defs>

      {/* お皿 */}
      <rect
        x={x} y={y} width={width} height={height} rx={rx} ry={rx}
        fill={theme.plate} stroke={theme.plateBorder} strokeWidth="1.5"
      />

      {/* チーズ本体 */}
      <rect
        x={x} y={y} width={width} height={height} rx={rx} ry={rx}
        fill={theme.cheese} mask="url(#cm)"
      />

      {/* ハイライト帯 */}
      <rect
        x={x + 6} y={y + 5}
        width={Math.max(0, cheeseWidth - 12)}
        height={height * 0.22} rx={10}
        fill={theme.cheeseHighlight} opacity={0.35}
      />

      {/* 下辺の影 */}
      <rect
        x={x + 4} y={y + height - 10}
        width={Math.max(0, cheeseWidth - 8)}
        height={8} rx={6}
        fill={theme.cheeseDark} opacity={0.15}
      />
    </>
  );
}