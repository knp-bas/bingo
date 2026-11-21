"use client";

import { useEffect, useRef, useState } from "react";
import { useGameState } from "@/hooks/useGameState";
import { NumberRoller, BALL_COLORS } from "@/components/NumberRoller";
import { CalledBoard } from "@/components/CalledBoard";
import { WinnersList } from "@/components/WinnersList";
import { JoinQR } from "@/components/JoinQR";
import { DrawCountPicker } from "@/components/DrawCountPicker";
import { IconCredit } from "@/components/IconCredit";
import { columnOf } from "@/lib/bingo";
import { nameFor } from "@/lib/icons";
import { IconImg } from "@/components/IconImg";
import { playFanfare, unlockAudio } from "@/lib/sound";
import { celebrate } from "@/lib/confetti";
import { hostPost, loadPin, savePin, useDrawCount, verifyPin } from "@/lib/host-client";
import type { WinnerInfo } from "@/lib/types";

/**
 * Projector view: big ornaments, history, board, winners.
 * If this browser is logged in as host, it also gets draw controls:
 * a button, Space/Enter to draw, and keys 1-4 to pick how many icons per draw.
 */
export default function ScreenPage() {
  const { state, rollEndsAt } = useGameState();
  const [sound, setSound] = useState(false);
  const [announce, setAnnounce] = useState<WinnerInfo | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [drawError, setDrawError] = useState<string | null>(null);
  const [drawCount, setDrawCount] = useDrawCount();

  useEffect(() => {
    setPin(loadPin());
  }, []);

  const round0 = state?.round ?? null;
  const canDraw =
    !!pin &&
    round0?.status === "playing" &&
    !rollEndsAt &&
    !drawing &&
    (state?.calls.length ?? 0) < round0.maxNumber;

  async function draw() {
    if (!canDraw || !pin) return;
    if (sound) unlockAudio();
    setDrawing(true);
    const err = await hostPost("/api/host/draw", pin, { count: drawCount });
    setDrawing(false);
    if (err) {
      if (!loadPin()) setPin(null);
      setDrawError(err);
      setTimeout(() => setDrawError(null), 3000);
    }
  }

  async function hostLogin() {
    const p = window.prompt("ใส่ PIN ของ host เพื่อกดสุ่มจากหน้านี้");
    if (!p) return;
    if (await verifyPin(p)) {
      savePin(p);
      setPin(p);
    } else {
      window.alert("PIN ไม่ถูกต้อง");
    }
  }

  // Keyboard: Space/Enter draws, 1-4 picks the batch size (works in fullscreen / with a clicker).
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const pinRef = useRef(pin);
  pinRef.current = pin;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A focused button handles its own key press; don't draw twice.
      if (e.repeat || (e.target instanceof Element && e.target.closest("button"))) return;
      if (e.code === "Space" || e.code === "Enter" || e.code === "NumpadEnter") {
        e.preventDefault();
        void drawRef.current();
      } else if (pinRef.current && /^[1-4]$/.test(e.key)) {
        setDrawCount(Number(e.key));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawCount]);

  const seenWinners = useRef<{ roundId: number | null; count: number } | null>(null);
  const announceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Announce each new winner with a banner + confetti + Jingle Bells.
  useEffect(() => {
    if (!state) return;
    const roundId = state.round?.id ?? null;
    const prev = seenWinners.current;
    seenWinners.current = { roundId, count: state.winners.length };
    if (!prev || prev.roundId !== roundId || state.winners.length <= prev.count) return;
    const latest = state.winners[state.winners.length - 1];
    setAnnounce(latest);
    void celebrate();
    if (sound) playFanfare();
    if (announceTimer.current) clearTimeout(announceTimer.current);
    announceTimer.current = setTimeout(() => setAnnounce(null), 5000);
  }, [state, sound]);

  function enableSound() {
    unlockAudio();
    setSound(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  }

  if (!state) return <main className="flex-1 grid place-items-center text-white/50 text-2xl">กำลังเชื่อมต่อ…</main>;

  const round = state.round;

  return (
    <main className="flex-1 h-dvh overflow-hidden p-[2vh] flex flex-col gap-[2vh]">
      <div className="fixed top-4 right-3 z-50 flex gap-2">
        {!pin && (
          <button onClick={hostLogin} className="rounded-xl bg-white/10 px-4 py-2 text-sm text-white/70 hover:bg-white/25">
            🎛️ host
          </button>
        )}
        {!sound && (
          <button onClick={enableSound} className="rounded-xl bg-white/15 px-4 py-2 text-sm hover:bg-white/25">
            🔔 เปิดเสียง + เต็มจอ
          </button>
        )}
      </div>

      {!round ? (
        <WaitingScreen online={state.online} />
      ) : (
        <div className="flex-1 min-h-0 grid grid-cols-[1.15fr_1fr] gap-[2vh]">
          {/* Left: the ornaments */}
          <section className="flex flex-col items-center justify-center gap-[2.5vh] rounded-[3vh] bg-black/15 border border-gold/20 p-[3vh] relative">
            <p className="text-[3.2vh] text-white/75 font-semibold h-[4vh]">
              {rollEndsAt
                ? "✨ กำลังสุ่ม…"
                : round.status === "finished"
                  ? "🏁 จบรอบแล้ว"
                  : state.calls.length
                    ? `ออกแล้ว ${state.calls.length} รูป`
                    : "🎄 เตรียมตัว…"}
            </p>
            <NumberRoller
              roundId={round.id}
              calls={state.calls}
              lastBatch={state.lastBatch}
              size={round.size}
              maxNumber={round.maxNumber}
              rollEndsAt={rollEndsAt}
              rollDurationMs={state.rolling?.durationMs ?? 1000}
              rollCount={state.rolling?.count ?? drawCount}
              variant="hero"
              names
              sound={sound}
              fx
            />
            <History calls={state.calls} lastBatch={state.lastBatch} size={round.size} />
            {pin && round.status === "playing" && (
              <div className="flex flex-col items-center gap-[1.2vh]">
                <div className="flex items-center gap-[2vh]">
                  <DrawCountPicker value={drawCount} onChange={setDrawCount} className="text-[2.2vh]" />
                  <button
                    onClick={() => void draw()}
                    disabled={!canDraw}
                    className="rounded-full bg-berry text-white font-extrabold text-[3.8vh] px-[5vh] py-[1.3vh] shadow-2xl transition active:scale-95 hover:brightness-110 disabled:opacity-30"
                  >
                    {rollEndsAt || drawing ? "กำลังสุ่ม…" : state.calls.length >= round.maxNumber ? "ครบทุกรูปแล้ว" : "🎁 สุ่ม"}
                  </button>
                </div>
                <p className="text-[1.7vh] text-white/40">{drawError ?? "Space / Enter = สุ่ม · ปุ่ม 1-4 = เปลี่ยนจำนวน"}</p>
              </div>
            )}
          </section>

          {/* Right: board, winners, join */}
          <section className="flex flex-col gap-[2vh] min-h-0">
            <div className="rounded-[3vh] bg-black/15 border border-gold/20 p-[2vh] text-[1.6vh]">
              <CalledBoard size={round.size} calls={state.calls} lastBatch={state.lastBatch} />
            </div>
            <div className="flex-1 min-h-0 grid grid-cols-[1fr_auto] gap-[2vh]">
              <div className="rounded-[3vh] bg-black/15 border border-gold/20 p-[2vh] overflow-hidden">
                <WinnersList winners={state.winners} max={round.maxWinners} size={round.size} big />
              </div>
              <div className="rounded-[3vh] bg-black/15 border border-gold/20 p-[2vh] flex flex-col items-center gap-[1vh] w-[22vh]">
                <p className="text-[1.8vh] text-white/70">สแกนเพื่อเล่น</p>
                <JoinQR className="w-full" showUrl={false} />
                <p className="text-[1.8vh] text-white/60 tabular-nums">👥 {state.playersInRound} คน</p>
              </div>
            </div>
          </section>
        </div>
      )}

      <IconCredit className="fixed bottom-1.5 right-3 z-30" />

      {announce && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-pine/70 backdrop-blur-sm pointer-events-none">
          <div className="animate-pop text-center rounded-[4vh] bg-gold text-pine px-[8vh] py-[5vh] shadow-2xl border-[1vh] border-berry">
            <p className="text-[10vh] font-extrabold leading-none">🔔 BINGO! 🔔</p>
            <p className="text-[6vh] font-extrabold mt-[2vh]">{announce.name}</p>
            <p className="text-[3.5vh] font-semibold mt-[1vh]">อันดับที่ {announce.rank}</p>
          </div>
        </div>
      )}
    </main>
  );
}

/** Ornaments drawn before the current batch, newest first. */
function History({ calls, lastBatch, size }: { calls: number[]; lastBatch: number; size: number }) {
  const prev = calls.slice(0, calls.length - Math.max(1, lastBatch)).slice(-8).reverse();
  if (!prev.length) return <div className="h-[9vh]" />;
  return (
    <div className="flex items-center gap-[1.5vh] h-[9vh]">
      <span className="text-white/50 text-[2vh]">ก่อนหน้า</span>
      {prev.map((n, i) => (
        <div
          key={n}
          title={nameFor(n, size)}
          className="ball grid place-items-center"
          style={{
            width: `${7.5 - i * 0.5}vh`,
            height: `${7.5 - i * 0.5}vh`,
            opacity: 1 - i * 0.09,
            ["--ball" as string]: BALL_COLORS[columnOf(n, size) % BALL_COLORS.length],
          }}
        >
          <span className="ball-face grid place-items-center w-[72%] h-[72%]"><IconImg n={n} size={size} className="w-[78%] h-[78%]" /></span>
        </div>
      ))}
    </div>
  );
}

function WaitingScreen({ online }: { online: number }) {
  return (
    <div className="flex-1 grid grid-cols-2 items-center gap-[6vh] px-[6vh]">
      <div className="flex flex-col gap-[3vh]">
        <p className="text-[5vh] font-semibold text-gold">🎄 Merry Christmas 🎄</p>
        <h1 className="text-[16vh] font-extrabold leading-none tracking-tight">
          {"BINGO".split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block animate-rise [text-shadow:0_0.05em_0_rgb(0_0_0/0.3)]"
              style={{ color: BALL_COLORS[i], animationDelay: `${i * 90}ms` }}
            >
              {ch}
            </span>
          ))}
          <span>!</span>
        </h1>
        <p className="text-[4.5vh] font-semibold">📱 สแกน QR เพื่อรับการ์ดของคุณ</p>
        <p className="text-[3vh] text-white/60">เข้ามาแล้ว {online} เครื่อง · รอ host เริ่มเกม…</p>
      </div>
      <JoinQR className="w-[60vh] max-w-full justify-self-center" />
    </div>
  );
}
