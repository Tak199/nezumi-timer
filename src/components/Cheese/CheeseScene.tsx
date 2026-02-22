import type { Phase } from "@/types/timer";
import type { PhaseTheme } from "@/lib/theme";
import {
  CHEESE,
  BITE_SHOW_THRESHOLD,
  CRUMBS_DATA,
  CRUMB_DENSITY,
  MOUSE_OFFSET_X,
  MOUSE_MAX_X,
  MOUSE_OFFSET_Y,
  SVG_VIEWBOX,
  SVG_MAX_WIDTH,
} from "@/lib/theme";
import CheeseBar from "./CheeseBar";
import Crumbs from "./Crumbs";
import MouseCharacter from "./MouseCharacter";

interface Props {
  progress: number;
  phase: Phase;
  theme: PhaseTheme;
}

export default function CheeseScene({ progress, phase, theme }: Props) {
  const isEating = phase === "focusing";
  const isSleeping = phase === "breaking";

  const remain = Math.max(CHEESE.minRemain, 1 - progress);
  const cheeseWidth = CHEESE.width * remain;
  const edgeX = CHEESE.x + cheeseWidth;
  const midY = CHEESE.y + CHEESE.height / 2;
  const showBites = progress > BITE_SHOW_THRESHOLD;

  const mx = Math.min(edgeX + MOUSE_OFFSET_X, MOUSE_MAX_X);
  const my = midY + MOUSE_OFFSET_Y;

  const crumbCount = showBites
    ? Math.min(
        CRUMBS_DATA.length,
        Math.floor(progress * CRUMBS_DATA.length * CRUMB_DENSITY) + 2
      )
    : 0;

  return (
    <svg
      viewBox={SVG_VIEWBOX}
      className="w-full"
      style={{ maxWidth: SVG_MAX_WIDTH }}
    >
      {crumbCount > 0 && (
        <Crumbs edgeX={edgeX} crumbCount={crumbCount} theme={theme} />
      )}

      <CheeseBar
        cheeseWidth={cheeseWidth}
        edgeX={edgeX}
        midY={midY}
        showBites={showBites}
        theme={theme}
      />

      <g transform={`translate(${mx}, ${my})`}>
        <MouseCharacter isEating={isEating} isSleeping={isSleeping} />
      </g>
    </svg>
  );
}