import { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useMeasureWidth, type DemoProps } from './TimingDemos';

export function ScrollDemo({ patternId, mode, params, replayKey, onParamChange }: DemoProps) {
  const isAfter = mode === 'after';

  if (patternId === 'scroll-linked-progress') {
    return <ScrollLinkedDemo isAfter={isAfter} params={params} onParamChange={onParamChange} />;
  }
  if (patternId === 'sticky-pinning') {
    return <StickyPinningDemo isAfter={isAfter} params={params} onParamChange={onParamChange} />;
  }
  if (patternId === 'parallax-depth') {
    return <ParallaxDepthDemo isAfter={isAfter} params={params} onParamChange={onParamChange} />;
  }
  if (patternId === 'speed-ramping') {
    return <SpeedRampingDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
  }
  if (patternId === 'horizontal-scroll-track') {
    return <HorizontalScrollTrackDemo isAfter={isAfter} params={params} onParamChange={onParamChange} />;
  }
  if (patternId === 'velocity-skew-stretch') {
    return <VelocitySkewDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  return <KineticTypographyDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function ScrollLinkedDemo({
  isAfter,
  params,
  onParamChange,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  onParamChange?: (key: string, val: number) => void;
}) {
  const [stageRef, stageW] = useMeasureWidth(300);
  const progress = (params.progress ?? 35) / 100;
  const triggered = progress > 0.35;
  const maxOffset = Math.max(40, Math.min(120, (stageW - 104) / 2));

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!onParamChange) return;
    e.preventDefault();
    const next = clamp(Math.round((params.progress ?? 35) + e.deltaY * 0.12), 0, 100);
    onParamChange('progress', next);
  };

  return (
    <div className="w-full max-w-md px-1 sm:px-4 flex flex-col items-center gap-2.5 sm:gap-4">
      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-amber-400 transition-transform duration-75 origin-left"
          style={{ transform: `scaleX(${isAfter ? progress : triggered ? 1 : 0})` }}
        />
      </div>
      <div
        ref={stageRef}
        onWheel={handleWheel}
        className="w-full h-24 sm:h-32 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center relative overflow-hidden cursor-ns-resize"
        title="마우스 휠로 직접 스크럽할 수 있습니다"
      >
        <div
          style={{
            transform: isAfter
              ? `translateX(${(progress - 0.5) * maxOffset * 2}px) rotate(${progress * 180}deg) scale(${0.75 + progress * 0.45})`
              : triggered
                ? 'scale(1.1)'
                : 'scale(0.8)',
            transition: isAfter ? 'none' : 'transform 300ms ease-out',
          }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/20 flex items-center justify-center font-mono text-xs font-bold text-slate-950"
        >
          {Math.round(progress * 100)}%
        </div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? '무대 위에서 휠 스크롤하거나 슬라이더를 드래그해 1:1 연동 확인'
          : '임계점(35%) 통과 시 1회만 토글됨 (스크럽 없음)'}
      </span>
    </div>
  );
}

function StickyPinningDemo({
  isAfter,
  params,
  onParamChange,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  onParamChange?: (key: string, val: number) => void;
}) {
  const scroll = params.scroll ?? 0;
  const chapter = scroll < 34 ? 0 : scroll < 68 ? 1 : 2;
  const chapters = [
    { badge: 'CH 01', title: 'Titanium Frame', color: 'from-sky-400 to-cyan-500', scale: 0.9, rotate: -12 },
    { badge: 'CH 02', title: 'Neural Optics', color: 'from-violet-400 to-fuchsia-500', scale: 1.08, rotate: 0 },
    { badge: 'CH 03', title: 'Spatial Audio', color: 'from-amber-400 to-rose-500', scale: 1.0, rotate: 14 },
  ];
  const current = chapters[chapter];

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!onParamChange) return;
    e.preventDefault();
    const next = clamp(Math.round(scroll + e.deltaY * 0.14), 0, 100);
    onParamChange('scroll', next);
  };

  return (
    <div className="w-full max-w-md px-1 sm:px-4 flex flex-col gap-2 sm:gap-3">
      <div
        onWheel={handleWheel}
        className="grid grid-cols-2 gap-2.5 sm:gap-3 h-32 sm:h-40 rounded-xl bg-white/[0.04] border border-white/10 p-2.5 sm:p-3 overflow-hidden cursor-ns-resize"
      >
        <div className="flex flex-col justify-center gap-1.5">
          {chapters.map((c, idx) => (
            <button
              key={c.badge}
              type="button"
              onClick={() => onParamChange?.('scroll', idx === 0 ? 10 : idx === 1 ? 50 : 85)}
              className={`px-2.5 py-1.5 rounded-lg border text-left transition-all cursor-pointer ${
                idx === chapter
                  ? 'bg-amber-400/15 border-amber-400/50 text-white'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              <div className="text-[10px] font-mono">{c.badge}</div>
              <div className="text-xs font-medium truncate">{c.title}</div>
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-black/40 border border-white/10 flex items-center justify-center relative overflow-hidden">
          <div
            style={{
              transform: isAfter
                ? `scale(${current.scale}) rotate(${current.rotate}deg)`
                : `translateY(${(50 - scroll) * 1.4}px)`,
            }}
            className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${current.color} transition-all duration-300 flex items-center justify-center text-slate-950 font-mono text-xs font-bold shadow-lg`}
          >
            {isAfter ? 'PINNED' : 'SCROLLS'}
          </div>
        </div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? '챕터 클릭 · 휠 스크롤로 고정 무대 상태 전환 확인'
          : '무대가 고정되지 않아 스크롤과 함께 화면 밖으로 밀려남'}
      </span>
    </div>
  );
}

function ParallaxDepthDemo({
  isAfter,
  params,
  onParamChange,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  onParamChange?: (key: string, val: number) => void;
}) {
  const rawScroll = params.scroll ?? 50;
  const scroll = (rawScroll - 50) / 50; // -1 to 1
  const depth = params.depth ?? 1.2;

  const bgY = isAfter ? scroll * -12 * depth : scroll * -28;
  const midY = isAfter ? scroll * -26 * depth : scroll * -28;
  const fgY = isAfter ? scroll * -46 * depth : scroll * -28;

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!onParamChange) return;
    e.preventDefault();
    onParamChange('scroll', clamp(Math.round(rawScroll + e.deltaY * 0.14), 0, 100));
  };

  return (
    <div className="w-full max-w-md px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
      <div
        onWheel={handleWheel}
        className="w-full h-32 sm:h-44 rounded-xl bg-slate-950 border border-white/10 relative overflow-hidden flex items-center justify-center cursor-ns-resize"
      >
        <div
          style={{ transform: `translate3d(0, ${bgY}px, 0)` }}
          className="absolute inset-4 rounded-xl border border-amber-400/20 bg-gradient-to-br from-amber-500/10 to-transparent flex items-start justify-end p-2.5"
        >
          <span className="text-[10px] font-mono text-amber-300/60">BG · 0.4x</span>
        </div>

        <div
          style={{ transform: `translate3d(0, ${midY}px, 0)` }}
          className="relative z-10 w-40 sm:w-44 h-24 rounded-xl bg-slate-800/90 border border-white/15 flex flex-col items-center justify-center shadow-xl"
        >
          <span className="text-[10px] font-mono text-slate-400">MID · 1.0x</span>
          <span className="text-sm font-semibold text-white">Depth Stage</span>
        </div>

        <div
          style={{ transform: `translate3d(58px, ${fgY + 28}px, 0)` }}
          className="absolute z-20 px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-mono text-[11px] font-bold shadow-xl"
        >
          FG · 1.6x
        </div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? '휠 스크롤 또는 슬라이더로 레이어별 속도 차 깊이감 확인' : '모든 레이어가 1.0x 동일 속도로 이동'}
      </span>
    </div>
  );
}

function SpeedRampingDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const [trackRef, trackW] = useMeasureWidth(320);
  const holdRatio = (params.holdRatio ?? 55) / 100;
  const duration = (params.duration ?? 1800) / 1000;
  const t1 = (1 - holdRatio) / 2;
  const t2 = 1 - t1;
  const endX = Math.max(120, trackW - 72);
  const holdStart = endX * 0.41;
  const holdEnd = endX * 0.56;

  return (
    <div className="w-full max-w-md px-1 sm:px-4 flex flex-col items-center gap-2.5 sm:gap-4">
      <div
        ref={trackRef}
        className="w-full h-14 sm:h-20 rounded-xl bg-white/[0.04] border border-white/10 relative flex items-center px-3 sm:px-4 overflow-hidden"
      >
        <div className="absolute left-1/2 -translate-x-1/2 w-24 inset-y-0 bg-amber-400/10 border-x border-amber-400/30 flex items-end justify-center pb-1">
          <span className="text-[9px] font-mono text-amber-300">HOLD ZONE</span>
        </div>
        <motion.div
          key={`${replayKey}-${isAfter}-${holdRatio}-${duration}-${Math.round(endX)}`}
          initial={{ x: 0 }}
          animate={isAfter ? { x: [0, holdStart, holdEnd, endX] } : { x: [0, endX] }}
          transition={
            isAfter
              ? { duration, times: [0, t1, t2, 1], ease: ['easeOut', 'linear', 'easeIn'] }
              : { duration, ease: 'linear' }
          }
          className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center font-mono text-[10px] font-bold shadow-lg shrink-0 ${
            isAfter ? 'bg-amber-400 text-slate-950' : 'bg-slate-500 text-white'
          }`}
        >
          CAM
        </motion.div>
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? `진입 가속 → 중앙 ${Math.round(holdRatio * 100)}% 슬로우 홀드 → 빠른 이탈`
          : '전 구간 등속 이동 (강조점 없음)'}
      </span>
    </div>
  );
}

function KineticTypographyDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const charDelay = (params.charDelay ?? 40) / 1000;
  const skew = params.skew ?? 8;
  const word = 'KINETIC';

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 px-2 sm:px-4">
      {isAfter ? (
        <div className="flex items-center overflow-hidden py-2">
          {word.split('').map((ch, i) => (
            <span key={`${replayKey}-${i}`} className="inline-block overflow-hidden">
              <motion.span
                initial={{ y: '120%', skewY: skew, opacity: 0.2 }}
                animate={{ y: '0%', skewY: 0, opacity: 1 }}
                transition={{
                  delay: i * charDelay,
                  duration: 0.52,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block text-3xl sm:text-5xl font-bold tracking-tight text-white px-0.5"
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>
      ) : (
        <motion.div
          key={`${replayKey}-before`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-300 py-2"
        >
          {word}
        </motion.div>
      )}
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `split-char delay ${Math.round(charDelay * 1000)}ms · skewY ${skew}°` : '통째로 페이드인'}
      </span>
    </div>
  );
}

function HorizontalScrollTrackDemo({
  isAfter,
  params,
  onParamChange,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  onParamChange?: (key: string, val: number) => void;
}) {
  const progress = (params.progress ?? 20) / 100;
  const cards = [
    { num: '01', title: 'Concept', accent: 'from-sky-500/80 to-indigo-600/80' },
    { num: '02', title: 'Prototype', accent: 'from-violet-500/80 to-fuchsia-600/80' },
    { num: '03', title: 'Choreography', accent: 'from-amber-500/80 to-orange-600/80' },
    { num: '04', title: 'Launch', accent: 'from-emerald-500/80 to-teal-600/80' },
  ];
  const activeIdx = Math.min(cards.length - 1, Math.floor(progress * cards.length));

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!onParamChange) return;
    e.preventDefault();
    onParamChange('progress', clamp(Math.round((params.progress ?? 20) + e.deltaY * 0.14), 0, 100));
  };

  return (
    <div className="w-full max-w-md px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
      <div
        onWheel={handleWheel}
        className="w-full h-28 sm:h-36 rounded-xl bg-slate-950/90 border border-white/10 overflow-hidden relative flex items-center px-3 sm:px-4 cursor-ns-resize"
      >
        <div
          style={{
            transform: isAfter ? `translate3d(-${progress * 58}%, 0, 0)` : 'none',
            transition: 'transform 60ms linear',
          }}
          className="flex items-center gap-3"
        >
          {cards.map((c, idx) => {
            const focused = isAfter && idx === activeIdx;
            return (
              <div
                key={c.num}
                style={{
                  transform: focused ? 'scale(1.04)' : 'scale(0.96)',
                  opacity: isAfter ? (focused ? 1 : 0.65) : 0.85,
                }}
                className={`w-28 h-24 rounded-xl bg-gradient-to-br ${c.accent} p-3 flex flex-col justify-between shrink-0 transition-all duration-200 border border-white/15`}
              >
                <span className="text-[10px] font-mono text-white/80">{c.num}</span>
                <span className="text-xs font-bold text-white">{c.title}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-amber-400 origin-left"
          style={{ transform: `scaleX(${isAfter ? Math.max(0.05, progress) : 0.25})` }}
        />
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter
          ? `세로 휠/슬라이더 ${Math.round(progress * 100)}% → 가로 translateX(-${Math.round(progress * 58)}%)`
          : '가로 매핑 없음 (우측 카드가 잘려 있음)'}
      </span>
    </div>
  );
}

function VelocitySkewDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const lastTop = useRef(0);
  const lastTime = useRef(performance.now());
  const decayTimer = useRef<number | null>(null);
  const maxSkew = params.maxSkew ?? 9;
  const recovery = params.recovery ?? 220;

  const skewSpring = useSpring(0, { stiffness: recovery, damping: 24 });
  const [liveSkew, setLiveSkew] = useState(0);

  const pushVelocity = (rawDelta: number) => {
    if (!isAfter) {
      skewSpring.set(0);
      setLiveSkew(0);
      return;
    }
    const clamped = clamp(rawDelta, -maxSkew, maxSkew);
    skewSpring.set(clamped);
    setLiveSkew(Number(clamped.toFixed(1)));
    if (decayTimer.current) window.clearTimeout(decayTimer.current);
    decayTimer.current = window.setTimeout(() => {
      skewSpring.set(0);
      setLiveSkew(0);
    }, 90);
  };

  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastTime.current);
    const dy = el.scrollTop - lastTop.current;
    lastTop.current = el.scrollTop;
    lastTime.current = now;
    pushVelocity((dy / dt) * 6.5);
  };

  const triggerBurstScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const goingDown = el.scrollTop < 120;
    el.scrollTo({ top: goingDown ? 260 : 0, behavior: 'smooth' });
    pushVelocity(goingDown ? maxSkew * 0.9 : -maxSkew * 0.9);
  };

  const items = ['Editorial 01', 'Editorial 02', 'Editorial 03', 'Editorial 04', 'Editorial 05', 'Editorial 06'];

  return (
    <div className="w-full max-w-sm px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
      <div className="flex items-center justify-between w-full gap-2">
        <span className="text-[11px] sm:text-xs text-slate-400">목록 안을 빠르게 스크롤해 보세요</span>
        <button
          type="button"
          onClick={triggerBurstScroll}
          className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-slate-200 cursor-pointer shrink-0"
        >
          빠르게 스크롤
        </button>
      </div>
      <div
        ref={listRef}
        onScroll={handleScroll}
        className="w-full h-32 sm:h-40 rounded-xl bg-slate-950/80 border border-white/10 overflow-y-auto p-2.5 sm:p-3 space-y-2"
      >
        {items.map((label, idx) => (
          <motion.div
            key={label}
            style={isAfter ? { skewY: skewSpring } : undefined}
            className="h-14 rounded-xl bg-gradient-to-r from-amber-500/20 via-white/[0.06] to-white/[0.03] border border-white/10 px-4 flex items-center justify-between"
          >
            <span className="text-xs font-semibold text-white">{label}</span>
            <span className="text-[10px] font-mono text-amber-300/80">0{idx + 1}</span>
          </motion.div>
        ))}
      </div>
      <span className="text-[11px] font-mono text-slate-400 text-center">
        {isAfter ? `maxSkew ±${maxSkew}° · 현재 skewY ${liveSkew}°` : '속도 연동 왜곡 없음 (skewY: 0°)'}
      </span>
    </div>
  );
}
