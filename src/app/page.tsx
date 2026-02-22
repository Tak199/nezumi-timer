"use client";

import { useTimer } from "@/hooks/useTimer";
import { THEMES, THEME_KEY_MAP } from "@/lib/theme";
import CheeseScene from "@/components/Cheese/CheeseScene";
import PhaseLabel from "@/components/Timer/PhaseLabel";
import TimerDisplay from "@/components/Timer/TimerDisplay";
import ActionButtons from "@/components/Timer/ActionButtons";
import DurationPicker from "@/components/Settings/DurationPicker";
import SessionDots from "@/components/SessionDots";

export default function Home() {
  const {
    state,
    progress,
    start,
    pause,
    reset,
    setFocusMinutes,
    setBreakMinutes,
  } = useTimer();

  const themeKey = THEME_KEY_MAP[state.phase];
  const theme = THEMES[themeKey];

  return (
    <main
      className={`min-h-screen bg-gradient-to-b ${theme.bg} flex flex-col items-center px-4 py-6 transition-all`}
      style={{ transitionDuration: "500ms" }}
    >
      {/* ヘッダー */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-3xl">🐭</span>
        <h1
          className="text-2xl font-black tracking-tight"
          style={{
            color: theme.text,
            fontFamily: "'Nunito', system-ui, sans-serif",
            transition: "color 0.5s",
          }}
        >
          ねずみタイマー
        </h1>
      </div>

      {/* フェーズ */}
      <div className="mb-3">
        <PhaseLabel phase={state.phase} theme={theme} />
      </div>

      {/* タイマー数字 */}
      <div className="mb-3">
        <TimerDisplay remainingSeconds={state.remainingSeconds} theme={theme} />
      </div>

      {/* チーズシーン */}
      <div className="w-full max-w-md mb-4 px-2">
        <CheeseScene progress={progress} phase={state.phase} theme={theme} />
      </div>

      {/* 操作ボタン */}
      <div className="mb-5">
        <ActionButtons
          phase={state.phase}
          onStart={start}
          onPause={pause}
          onReset={reset}
          theme={theme}
        />
      </div>

      {/* 時間設定 */}
      <div className="mb-4">
        <DurationPicker
          focusMinutes={state.focusMinutes}
          breakMinutes={state.breakMinutes}
          onFocusChange={setFocusMinutes}
          onBreakChange={setBreakMinutes}
          theme={theme}
        />
      </div>

      {/* セッション */}
      <SessionDots count={state.completedSessions} theme={theme} />
    </main>
  );
}