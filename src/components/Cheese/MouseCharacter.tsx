import { MOUSE_ANIM, MOUSE_COLORS } from "@/lib/theme";

interface Props {
  isEating: boolean;
  isSleeping: boolean;
}

export default function MouseCharacter({ isEating, isSleeping }: Props) {
  const C = MOUSE_COLORS;
  const A = MOUSE_ANIM;

  return (
    <g>
      {/* 集中中のみバウンス */}
      {isEating && (
        <animateTransform
          attributeName="transform"
          type="translate"
          values={`0 0;0 -${A.bouncePx};0 0`}
          dur={A.bounceDur}
          repeatCount="indefinite"
        />
      )}

      {/* しっぽ */}
      <path
        d="M 22 2 C 34 -14, 40 -2, 34 10"
        fill="none"
        stroke={C.tail}
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        {isEating && (
          <animate
            attributeName="d"
            values="M 22 2 C 34 -14,40 -2,34 10;M 22 2 C 36 -10,42 2,36 12;M 22 2 C 34 -14,40 -2,34 10"
            dur={A.tailDur}
            repeatCount="indefinite"
          />
        )}
      </path>

      {/* からだ */}
      <ellipse cx="6" cy="2" rx="22" ry="17" fill={C.body} />
      <ellipse cx="4" cy="3" rx="18" ry="14" fill={C.bodyInner} />

      {/* あたま */}
      <circle cx="-18" cy="-3" r="16" fill={C.head} />

      {/* みみ */}
      <ellipse cx="-30" cy="-18" rx="9" ry="12" fill={C.earOuter} />
      <ellipse cx="-30" cy="-18" rx="6" ry="8.5" fill={C.earInner} opacity={C.earInnerOpacity} />
      <ellipse cx="-10" cy="-20" rx="9" ry="12" fill={C.earOuter} />
      <ellipse cx="-10" cy="-20" rx="6" ry="8.5" fill={C.earInner} opacity={C.earInnerOpacity} />

      {/* め */}
      {isSleeping ? (
        <path
          d="M -25 -5 Q -21.5 -1.5 -18 -5"
          fill="none"
          stroke={C.sleepEye}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="-23" cy="-5" r="4" fill={C.eye} />
          <circle cx="-21.5" cy="-6.8" r="1.5" fill={C.eyeGlint} />
          {isEating && (
            <circle cx="-21.5" cy="-6.8" r="1.5" fill={C.eyeGlint}>
              <animate
                attributeName="r"
                values="1.5;2;1.5"
                dur={A.eyeGlintDur}
                repeatCount="indefinite"
              />
            </circle>
          )}
        </>
      )}

      {/* ほっぺ */}
      <circle cx="-24" cy="4" r="5" fill={C.cheek} opacity={C.cheekOpacity} />

      {/* はな */}
      <ellipse cx="-33" cy="0" rx="3.5" ry="2.8" fill={C.nose} />

      {/* ひげ */}
      <line x1="-36" y1="-3" x2="-47" y2="-7" stroke={C.whisker} strokeWidth="0.8" />
      <line x1="-37" y1="1" x2="-47" y2="3" stroke={C.whisker} strokeWidth="0.8" />
      <line x1="-36" y1="4" x2="-46" y2="8" stroke={C.whisker} strokeWidth="0.8" />

      {/* くち */}
      {isEating ? (
        <ellipse cx="-30" cy="5" rx="3" ry="2.5" fill={C.mouth} opacity="0.7">
          <animate attributeName="ry" values="2.5;0.6;2.5" dur={A.mouthDur} repeatCount="indefinite" />
          <animate attributeName="rx" values="3;2;3" dur={A.mouthDur} repeatCount="indefinite" />
        </ellipse>
      ) : (
        <path
          d="M -29 4 Q -26.5 7.5 -23 4"
          fill="none"
          stroke={C.smileLine}
          strokeWidth="1"
          strokeLinecap="round"
        />
      )}

      {/* あし */}
      <ellipse cx="-8" cy="17" rx="6" ry="4" fill={C.foot} />
      <ellipse cx="18" cy="17" rx="7" ry="4.5" fill={C.foot} />

      {/* 💤 */}
      {isSleeping &&
        [0, 1, 2].map((i) => (
          <text
            key={i}
            x={-2 + i * 8}
            y={-22 - i * 8}
            fill={C.zzz}
            fontSize={10 + i * 3}
            fontWeight="bold"
            opacity="0"
          >
            z
            <animate
              attributeName="opacity"
              values={`0;${0.85 - i * 0.2};0`}
              dur={A.zzzDur}
              begin={`${i * A.zzzDelayStep}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0;${4 + i} -${10 + i * 3}`}
              dur={A.zzzDur}
              begin={`${i * A.zzzDelayStep}s`}
              repeatCount="indefinite"
            />
          </text>
        ))}
    </g>
  );
}