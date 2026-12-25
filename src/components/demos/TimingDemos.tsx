import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Check, MoveHorizontal, ArrowDown } from 'lucide-react';

export interface DemoProps {
  patternId: string;
  mode: 'before' | 'after';
  params: Record<string, number>;
  replayKey: number;
  onParamChange?: (key: string, val: number) => void;
}

export function useMeasureWidth(fallback = 280) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const next = el.clientWidth;
      if (next > 0) setWidth(next);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, width] as const;
}

export function TimingDemo({ patternId, mode, params, replayKey }: DemoProps) {
  const isAfter = mode === 'after';

  if (patternId === 'easing-curve') {
    return <EasingCurveDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
  }
  if (patternId === 'spring-physics') {
    return <SpringPhysicsDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'anticipation') {
    return <AnticipationDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
  }
  if (patternId === 'overshoot-settle') {
    return <OvershootDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
  }
  if (patternId === 'inertia-momentum-decay') {
    return <InertiaDecayDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'rubber-banding') {
    return <RubberBandingDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  return <StaggerDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
}

function EasingCurveDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const [trackRef, trackW] = useMeasureWidth(300);
  const duration = (params.duration ?? 550) / 1000;
  const strength = params.curveStrength ?? 3;
  const curves: Record<number, [number, number, number, number]> = {
    1: [0.25, 1, 0.5, 1],
    2: [0.22, 1, 0.36, 1],
    3: [0.16, 1, 0.3, 1],
  };
  const ease = isAfter ? curves[strength] ?? curves[3] : 'linear';
  const travel = Math.max(80, trackW - 64);

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-5 w-full max-w-md px-1 sm:px-4">
      <div
        ref={trackRef}
        className="w-full relative h-12 sm:h-14 rounded-xl bg-white/5 border border-white/10 flex items-center px-2.5 sm:px-3 overflow-hidden"
      >
        <div className="absolute inset-x-3 h-px bg-white/10" />
        <motion.div
          key={`${replayKey}-${isAfter}-${duration}-${strength}-${Math.round(travel)}`}
          initial={{ x: 0 }}
          animate={{ x: travel }}
          transition={{ duration, ease }}
          className={`relative z-10 w-10 h-10 rounded-lg flex items-center justify-center text-xs font-mono font-semibold shadow-lg shrink-0 ${
            isAfter
              ? 'bg-sky-400 text-slate-950 shadow-sky-500/30'
              : 'bg-slate-500 text-white'
          }`}
        >
          {isAfter ? 'EXP' : 'LIN'}
        </motion.div>
      </div>
      <div className="flex items-center justify-between w-full text-[11px] font-mono text-slate-400 gap-2">
        <span className="truncate">
          {isAfter ? `cubic-bezier(${curves[strength].join(', ')})` : 'linear (등속)'}
        </span>
        <span className="shrink-0">{Math.round(duration * 1000)}ms</span>
      </div>
    </div>
  );
}

function SpringPhysicsDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [toggled, setToggled] = useState(false);
  const [trackRef, trackW] = useMeasureWidth(260);
  const stiffness = params.stiffness ?? 340;
  const damping = params.damping ?? 20;
  const travel = Math.max(80, trackW - 64);

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 w-full max-w-xs px-1 sm:px-4">
      <p className="text-[11px] sm:text-xs text-slate-400 text-center">
        트랙을 연속 클릭해 <span className="text-slate-200">중단·전환 시 관성</span>을 비교하세요
      </p>
      <div ref={trackRef} className="w-full">
        <button
          type="button"
          onClick={() => setToggled((v) => !v)}
          className="w-full h-14 sm:h-16 rounded-2xl bg-white/5 border border-white/15 p-1.5 sm:p-2 flex items-center cursor-pointer text-left hover:border-sky-400/50"
        >
          <motion.div
            animate={{ x: toggled ? travel : 0 }}
            transition={
              isAfter
                ? { type: 'spring', stiffness, damping }
                : { duration: 0.45, ease: 'linear' }
            }
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-xs font-mono font-bold shadow-lg shrink-0 ${
              isAfter
                ? 'bg-sky-400 text-slate-950 shadow-sky-400/30'
                : 'bg-slate-500 text-white'
            }`}
          >
            {toggled ? 'ON' : 'OFF'}
          </motion.div>
        </button>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? `spring(stiffness: ${stiffness}, damping: ${damping})` : 'fixed linear 450ms (속도 초기화됨)'}
      </span>
    </div>
  );
}

function AnticipationDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const [trackRef, trackW] = useMeasureWidth(300);
  const pullback = params.pullback ?? 18;
  const duration = (params.duration ?? 650) / 1000;
  const travel = Math.max(90, trackW - 128);

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-5 w-full max-w-md px-1 sm:px-4">
      <div
        ref={trackRef}
        className="w-full h-14 sm:h-20 rounded-xl bg-white/5 border border-white/10 flex items-center px-8 sm:px-10 overflow-hidden relative"
      >
        <div className="w-px h-6 sm:h-8 bg-white/15 absolute left-11 sm:left-14" />
        <motion.div
          key={`${replayKey}-${isAfter}-${pullback}-${duration}-${Math.round(travel)}`}
          initial={{ x: 0, scaleX: 1, scaleY: 1 }}
          animate={
            isAfter
              ? {
                  x: [0, -pullback, travel],
                  scaleX: [1, 0.85, 1.12, 1],
                  scaleY: [1, 1.12, 0.92, 1],
                }
              : { x: [0, travel] }
          }
          transition={
            isAfter
              ? { duration, times: [0, 0.28, 1], ease: ['easeOut', 'easeIn'] }
              : { duration, ease: 'easeOut' }
          }
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shadow-lg shrink-0 ${
            isAfter
              ? 'bg-sky-400 text-slate-950 shadow-sky-500/30'
              : 'bg-slate-500 text-white'
          }`}
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? `출발 전 -${pullback}px 예비 압축 후 가속 발사` : '예비 동작 없이 즉시 출발'}
      </span>
    </div>
  );
}

function OvershootDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const overshoot = params.overshoot ?? 1.55;
  const duration = (params.duration ?? 480) / 1000;

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-4">
      <motion.div
        key={`${replayKey}-${isAfter}-${overshoot}-${duration}`}
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          isAfter
            ? { duration, ease: [0.34, overshoot, 0.64, 1] }
            : { duration, ease: 'easeOut' }
        }
        className={`w-14 h-14 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shadow-xl ${
          isAfter
            ? 'bg-emerald-400 text-slate-950 shadow-emerald-500/30'
            : 'bg-slate-500 text-white'
        }`}
      >
        <Check className="w-7 h-7 sm:w-9 sm:h-9 stroke-[2.8]" />
      </motion.div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? `cubic-bezier(0.34, ${overshoot.toFixed(2)}, 0.64, 1)` : 'ease-out (오버슈트 없음)'}
      </span>
    </div>
  );
}

function StaggerDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const delaySec = (params.delay ?? 55) / 1000;
  const distance = params.distance ?? 18;
  const items = ['Timing', 'Depth', 'Rhythm', 'Focus', 'Curve', 'Motion'];

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 w-full max-w-md px-1 sm:px-4">
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full">
        {items.map((label, i) => (
          <motion.div
            key={`${replayKey}-${isAfter}-${delaySec}-${distance}-${label}`}
            initial={{ opacity: 0, y: isAfter ? distance : 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: isAfter ? i * delaySec : 0,
              duration: isAfter ? 0.42 : 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="h-11 sm:h-14 rounded-xl bg-white/[0.06] border border-white/10 flex flex-col items-center justify-center gap-0.5"
          >
            <span className="text-[10px] font-mono text-sky-400/80">0{i + 1}</span>
            <span className="text-xs font-medium text-slate-200">{label}</span>
          </motion.div>
        ))}
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? `stagger: ${Math.round(delaySec * 1000)}ms · 총 지연 ${Math.round(delaySec * 5 * 1000)}ms`
          : 'stagger: 0ms (6개 카드 동시 출현)'}
      </span>
    </div>
  );
}

function InertiaDecayDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [trackRef, trackW] = useMeasureWidth(300);
  const [pos, setPos] = useState(0);
  const [velDisplay, setVelDisplay] = useState(0);
  const dragging = useRef(false);
  const startX = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const velocityRef = useRef(0);
  const posRef = useRef(0);
  const rafRef = useRef(0);

  const maxX = Math.max(80, trackW - 72);
  const friction = params.friction ?? 0.94;
  const power = params.power ?? 1.2;

  useEffect(() => {
    posRef.current = Math.min(posRef.current, maxX);
    setPos(posRef.current);
  }, [maxX]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const launchInertia = (initialVel: number) => {
    cancelAnimationFrame(rafRef.current);
    if (!isAfter) {
      setVelDisplay(0);
      return;
    }
    let v = initialVel * power;
    const step = () => {
      posRef.current += v;
      if (posRef.current < 0) {
        posRef.current = 0;
        v = -v * 0.45;
      } else if (posRef.current > maxX) {
        posRef.current = maxX;
        v = -v * 0.45;
      }
      v *= friction;
      setPos(posRef.current);
      setVelDisplay(Math.round(Math.abs(v * 60)));
      if (Math.abs(v) > 0.25) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setVelDisplay(0);
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(rafRef.current);
    dragging.current = true;
    startX.current = e.clientX - posRef.current;
    lastX.current = e.clientX;
    lastTime.current = performance.now();
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const now = performance.now();
    const dt = Math.max(1, now - lastTime.current);
    const dx = e.clientX - lastX.current;
    velocityRef.current = (dx / dt) * 16;
    lastX.current = e.clientX;
    lastTime.current = now;

    const next = Math.max(0, Math.min(maxX, e.clientX - startX.current));
    posRef.current = next;
    setPos(next);
  };

  const onPointerUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    launchInertia(velocityRef.current);
  };

  const triggerFlick = () => {
    const dir = posRef.current > maxX / 2 ? -1 : 1;
    if (isAfter) {
      launchInertia(dir * 16);
    } else {
      const next = Math.max(0, Math.min(maxX, posRef.current + dir * 36));
      posRef.current = next;
      setPos(next);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3.5 w-full max-w-md px-1 sm:px-4">
      <div className="flex items-center justify-between w-full gap-2">
        <span className="text-[11px] sm:text-xs text-slate-400">퍽(Puck)을 좌우로 휙 던져 보세요</span>
        <button
          type="button"
          onClick={triggerFlick}
          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-slate-200 cursor-pointer shrink-0"
        >
          강하게 플릭
        </button>
      </div>
      <div
        ref={trackRef}
        className="w-full h-13 sm:h-16 rounded-2xl bg-white/5 border border-white/15 p-1.5 sm:p-2 flex items-center relative overflow-hidden touch-none select-none"
      >
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ transform: `translate3d(${pos}px, 0, 0)` }}
          className={`w-14 h-12 rounded-xl flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg shrink-0 ${
            isAfter
              ? 'bg-sky-400 text-slate-950 shadow-sky-500/30'
              : 'bg-slate-500 text-white'
          }`}
        >
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? `friction: ${friction.toFixed(2)} · velocity: ${velDisplay} px/s`
          : '관성 없음 (손을 떼면 즉시 정지)'}
      </span>
    </div>
  );
}

function RubberBandingDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startY = useRef(0);
  const resistance = params.resistance ?? 0.3;
  const stiffness = params.stiffness ?? 340;

  const rubberBand = (raw: number) => {
    if (raw <= 0) return 0;
    const limit = 74;
    return (raw * resistance * limit) / (raw * resistance + limit);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const raw = Math.max(0, e.clientY - startY.current);
    setPull(isAfter ? rubberBand(raw) : 0);
  };

  const onPointerUp = () => {
    setDragging(false);
    setPull(0);
  };

  const simulatePull = () => {
    if (!isAfter) return;
    setPull(rubberBand(180));
    setTimeout(() => setPull(0), 260);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 w-full max-w-xs px-1 sm:px-4">
      <div className="flex items-center justify-between w-full gap-2">
        <span className="text-[11px] sm:text-xs text-slate-400">카드를 아래로 당겨 보세요</span>
        <button
          type="button"
          onClick={simulatePull}
          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-slate-200 cursor-pointer shrink-0"
        >
          당김 테스트
        </button>
      </div>
      <div className="w-full h-28 sm:h-36 rounded-2xl bg-slate-950/80 border border-white/10 relative overflow-hidden p-2 sm:p-2.5">
        <div className="absolute inset-x-0 top-2 flex items-center justify-center gap-1 text-[10px] font-mono text-sky-400/80">
          <ArrowDown className="w-3 h-3" />
          {isAfter ? `RESISTANCE +${Math.round(pull)}px` : 'HARD BOUNDARY (0px)'}
        </div>
        <motion.div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          animate={{ y: pull }}
          transition={
            dragging
              ? { duration: 0 }
              : { type: 'spring', stiffness, damping: 26 }
          }
          className={`relative z-10 w-full h-full rounded-xl border p-3.5 flex flex-col justify-between cursor-grab active:cursor-grabbing select-none touch-none ${
            isAfter
              ? 'bg-slate-800/95 border-sky-400/40'
              : 'bg-slate-800/80 border-white/10'
          }`}
        >
          <div className="w-10 h-1 rounded-full bg-white/25 mx-auto" />
          <div>
            <div className="text-xs font-semibold text-white">Top of Feed</div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {isAfter ? '한계 초과 시 비선형 저항 후 스프링 복귀' : '상단 경계에서 입력 무시됨'}
            </div>
          </div>
        </motion.div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? `resistance: ${resistance.toFixed(2)} · spring ${stiffness}` : 'overscroll 탄성 없음'}
      </span>
    </div>
  );
}
