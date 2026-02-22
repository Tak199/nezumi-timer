// ========================================
// 🎨 デザイン定数（調整はここだけ）
// ========================================

// ---- タイマー ----
export const FOCUS_PRESETS = [20, 25, 30] as const;
export const BREAK_PRESETS = [5, 10] as const;
export const DEFAULT_FOCUS_MINUTES = 25;
export const DEFAULT_BREAK_MINUTES = 5;
export const TICK_INTERVAL_MS = 1000;

// ---- チーズバー寸法 (SVG 座標) ----
export const CHEESE = {
  x: 10,
  y: 30,
  width: 310,
  height: 72,
  rx: 16,
  minRemain: 0.02,
} as const;

// ---- チーズ穴 ----
export const CHEESE_HOLES = [
  { x: 30, y: 15, r: 7 },
  { x: 75, y: 50, r: 5.5 },
  { x: 120, y: 20, r: 8 },
  { x: 175, y: 52, r: 6 },
  { x: 55, y: 55, r: 5 },
  { x: 225, y: 28, r: 6.5 },
  { x: 150, y: 58, r: 4.5 },
  { x: 260, y: 48, r: 5 },
  { x: 100, y: 42, r: 4 },
] as const;
export const CHEESE_HOLE_OPACITY = 0.3;

// ---- かじり跡 ----
export const BITE_MARKS = [
  { dy: -26, r: 9 },
  { dy: -10, r: 13 },
  { dy: 5, r: 11 },
  { dy: 18, r: 14 },
  { dy: 30, r: 8 },
] as const;
export const BITE_SHOW_THRESHOLD = 0.005;

// ---- パンくず ----
export const CRUMBS_DATA = [
  { dx: 5, dy: 78, r: 2.8 },
  { dx: 12, dy: 85, r: 2.0 },
  { dx: -3, dy: 82, r: 1.6 },
  { dx: 20, dy: 80, r: 2.3 },
  { dx: 8, dy: 90, r: 1.4 },
  { dx: -8, dy: 76, r: 1.8 },
  { dx: 25, dy: 88, r: 1.5 },
  { dx: 16, dy: 92, r: 2.0 },
  { dx: 30, dy: 84, r: 1.3 },
  { dx: 40, dy: 60, r: 1.8 },
  { dx: 50, dy: 78, r: 2.2 },
  { dx: 35, dy: 50, r: 1.5 },
  { dx: 55, dy: 68, r: 1.6 },
  { dx: 45, dy: 88, r: 1.2 },
] as const;
export const CRUMB_OPACITY_MIN = 0.4;
export const CRUMB_OPACITY_MAX = 0.6;
export const CRUMB_DENSITY = 1.5;

// ---- ねずみ位置 ----
export const MOUSE_OFFSET_X = 8;
export const MOUSE_MAX_X = 360;
export const MOUSE_OFFSET_Y = -3;

// ---- ねずみアニメ ----
export const MOUSE_ANIM = {
  bouncePx: 2.5,
  bounceDur: "0.9s",
  tailDur: "0.7s",
  mouthDur: "0.5s",
  eyeGlintDur: "0.5s",
  zzzDur: "2.8s",
  zzzDelayStep: 0.7,
} as const;

// ---- ねずみの色 ----
export const MOUSE_COLORS = {
  body: "#C8C8C8",
  bodyInner: "#D8D8D8",
  head: "#E0E0E0",
  earOuter: "#E0E0E0",
  earInner: "#FFAB91",
  earInnerOpacity: 0.55,
  eye: "#2D2D2D",
  eyeGlint: "white",
  cheek: "#FFCDD2",
  cheekOpacity: 0.35,
  nose: "#FF8A80",
  mouth: "#FF8A80",
  whisker: "#AAA",
  tail: "#B0B0B0",
  sleepEye: "#666",
  zzz: "#94A3B8",
  smileLine: "#AAA",
  foot: "#C8C8C8",
} as const;

// ---- SVG 全体 ----
export const SVG_VIEWBOX = "0 0 410 145";
export const SVG_MAX_WIDTH = 420;

// ---- フェーズテーマ ----
export interface PhaseTheme {
  bg: string;
  text: string;
  subtext: string;
  accentLight: string;
  cheese: string;
  cheeseDark: string;
  cheeseHole: string;
  cheeseHighlight: string;
  plate: string;
  plateBorder: string;
  crumb: string;
  buttonBg: string;
}

export const THEMES: Record<string, PhaseTheme> = {
  focus: {
    bg: "from-amber-50 via-yellow-50 to-orange-50",
    text: "#78350F",
    subtext: "#B45309",
    accentLight: "#FEF3C7",
    cheese: "#FFD54F",
    cheeseDark: "#FFC107",
    cheeseHole: "#FFE082",
    cheeseHighlight: "#FFF176",
    plate: "#FFF8E1",
    plateBorder: "#FFE0B2",
    crumb: "#FFCC80",
    buttonBg: "#F59E0B",
  },
  breaking: {
    bg: "from-emerald-50 via-green-50 to-teal-50",
    text: "#064E3B",
    subtext: "#047857",
    accentLight: "#D1FAE5",
    cheese: "#86EFAC",
    cheeseDark: "#4ADE80",
    cheeseHole: "#BBF7D0",
    cheeseHighlight: "#A7F3D0",
    plate: "#ECFDF5",
    plateBorder: "#A7F3D0",
    crumb: "#BBF7D0",
    buttonBg: "#10B981",
  },
  idle: {
    bg: "from-orange-50 via-amber-50 to-yellow-50",
    text: "#78350F",
    subtext: "#92400E",
    accentLight: "#FEF3C7",
    cheese: "#FFD54F",
    cheeseDark: "#FFC107",
    cheeseHole: "#FFE082",
    cheeseHighlight: "#FFF176",
    plate: "#FFF8E1",
    plateBorder: "#FFE0B2",
    crumb: "#FFCC80",
    buttonBg: "#F59E0B",
  },
  paused: {
    bg: "from-blue-50 via-sky-50 to-indigo-50",
    text: "#1E3A5F",
    subtext: "#2563EB",
    accentLight: "#DBEAFE",
    cheese: "#93C5FD",
    cheeseDark: "#60A5FA",
    cheeseHole: "#BFDBFE",
    cheeseHighlight: "#BAE6FD",
    plate: "#EFF6FF",
    plateBorder: "#BFDBFE",
    crumb: "#BFDBFE",
    buttonBg: "#3B82F6",
  },
};

export const THEME_KEY_MAP: Record<string, string> = {
  focusing: "focus",
  breaking: "breaking",
  paused: "paused",
  idle: "idle",
};

export const PHASE_LABELS: Record<string, { emoji: string; text: string }> = {
  idle: { emoji: "🐭", text: "さぁ、はじめよう！" },
  focusing: { emoji: "🧀", text: "もぐもぐ 集中タイム" },
  breaking: { emoji: "😴", text: "ひとやすみ…" },
  paused: { emoji: "⏸️", text: "おやすみ中" },
};