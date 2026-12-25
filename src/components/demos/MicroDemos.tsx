import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'motion/react';
import { Sparkles, Heart, Compass, Layers, Zap, Loader2, Check, AlertCircle } from 'lucide-react';
import { useMeasureWidth, type DemoProps } from './TimingDemos';

export function MicroDemo({ patternId, mode, params, replayKey }: DemoProps) {
  const isAfter = mode === 'after';

  if (patternId === 'squish-press-feedback') {
    return <SquishPressDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'magnetic-pull') {
    return <MagneticPullDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'follow-through') {
    return <FollowThroughDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'focus-dimming') {
    return <FocusDimmingDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'morphing-state-button') {
    return <MorphingStateButtonDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'error-shake-nudge') {
    return <ErrorShakeNudgeDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  return <ShimmerOptimisticDemo key={replayKey} isAfter={isAfter} params={params} />;
}

function SquishPressDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [count, setCount] = useState(0);
  const pressScale = params.pressScale ?? 0.94;

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-4">
      <p className="text-[11px] sm:text-xs text-slate-400">버튼을 길게 눌렀다 떼며 손맛을 느껴보세요</p>
      {isAfter ? (
        <motion.button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: pressScale }}
          transition={{ type: 'spring', stiffness: 520, damping: 22 }}
          className="px-6 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Apply Tactile ({count})
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          style={{ transform: 'none' }}
          className="px-6 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl bg-slate-600 hover:bg-slate-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Flat Button ({count})
        </button>
      )}
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `whileTap scale: ${pressScale.toFixed(2)} + spring return` : '물리적 압축 없이 색상만 변경'}
      </span>
    </div>
  );
}

function MagneticPullDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const strength = params.strength ?? 0.3;
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isAfter || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3">
      <p className="text-[11px] sm:text-xs text-slate-400">포인터를 점선 영역 안팎으로 움직여 보세요</p>
      <div
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="w-56 sm:w-64 h-24 sm:h-36 rounded-2xl border border-dashed border-white/15 flex items-center justify-center"
      >
        <motion.button
          type="button"
          style={isAfter ? { x, y } : undefined}
          className={`px-6 py-3 rounded-full text-sm font-semibold cursor-pointer shadow-lg ${
            isAfter
              ? 'bg-emerald-400 text-slate-950 shadow-emerald-500/25'
              : 'bg-slate-600 text-white'
          }`}
        >
          Explore Work ↗
        </motion.button>
      </div>
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `pointer attraction strength: ${strength.toFixed(2)}` : '커서 좌표에 반응하지 않음'}
      </span>
    </div>
  );
}

function FollowThroughDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [right, setRight] = useState(false);
  const [trackRef, trackW] = useMeasureWidth(300);
  const lag = params.lag ?? 3;
  const maxTravel = Math.max(40, Math.min(140, trackW - 184));
  const targetX = right ? maxTravel : 0;

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-4 w-full max-w-md px-1 sm:px-4">
      <button
        type="button"
        onClick={() => setRight((v) => !v)}
        className="px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-slate-200 cursor-pointer"
      >
        위치 전환 (Toggle)
      </button>
      <div
        ref={trackRef}
        className="w-full h-18 sm:h-24 rounded-xl bg-white/[0.04] border border-white/10 p-2 sm:p-3 flex items-center overflow-hidden"
      >
        <motion.div
          animate={{ x: targetX }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="w-36 sm:w-40 h-13 sm:h-16 rounded-xl bg-slate-800 border border-white/15 p-2 sm:p-2.5 flex items-center gap-2.5 sm:gap-3 shadow-lg shrink-0"
        >
          <motion.div
            animate={{ x: isAfter ? (right ? 4 : -4) : 0, rotate: isAfter ? (right ? 12 : -12) : 0 }}
            transition={
              isAfter
                ? { type: 'spring', stiffness: 200 - lag * 24, damping: 14 }
                : { duration: 0 }
            }
            className="w-10 h-10 rounded-lg bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0"
          >
            <Compass className="w-5 h-5" />
          </motion.div>
          <motion.div
            animate={{ x: isAfter ? (right ? 3 : -3) : 0 }}
            transition={
              isAfter
                ? { type: 'spring', stiffness: 170 - lag * 20, damping: 15 }
                : { duration: 0 }
            }
            className="flex flex-col"
          >
            <span className="text-xs font-semibold text-white">Layer</span>
            <span className="text-[10px] font-mono text-slate-400">
              {isAfter ? 'Lag follow' : 'Rigid lock'}
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FocusDimmingDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [hovered, setHovered] = useState<number | null>(null);
  const dimOpacity = params.dimOpacity ?? 0.4;
  const items = [
    { icon: Compass, label: 'Camera' },
    { icon: Layers, label: 'Depth' },
    { icon: Zap, label: 'Timing' },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-4 w-full max-w-md px-1 sm:px-4">
      <p className="text-[11px] sm:text-xs text-slate-400">카드 위에 마우스를 올리거나 탭해 보세요</p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full">
        {items.map((item, i) => {
          const Icon = item.icon;
          const isDimmed = isAfter && hovered !== null && hovered !== i;
          const isFocused = hovered === i;
          return (
            <button
              key={item.label}
              type="button"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              style={{
                opacity: isDimmed ? dimOpacity : 1,
                filter: isDimmed ? 'saturate(0.4)' : 'none',
                transform: isAfter && isFocused ? 'translateY(-3px)' : 'none',
              }}
              className={`h-18 sm:h-24 rounded-xl border p-2 sm:p-3 flex flex-col items-center justify-center gap-1.5 sm:gap-2 transition-all duration-200 cursor-pointer ${
                isFocused
                  ? 'bg-emerald-400/15 border-emerald-400/60 text-white'
                  : 'bg-white/[0.05] border-white/10 text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5 text-emerald-300" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `비활성 형제 opacity: ${dimOpacity.toFixed(2)}` : '주변 감광 없음'}
      </span>
    </div>
  );
}

function ShimmerOptimisticDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);
  const speed = params.speed ?? 1600;

  const toggleLike = () => {
    if (isAfter) {
      setLiked((v) => !v);
    } else {
      if (pending) return;
      setPending(true);
      setTimeout(() => {
        setLiked((v) => !v);
        setPending(false);
      }, 750);
    }
  };

  return (
    <div className="w-full max-w-sm px-2 sm:px-4 flex flex-col gap-3.5">
      <div
        style={{ ['--shimmer-duration' as string]: `${speed}ms` }}
        className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col gap-2.5"
      >
        <div className="flex items-center justify-between">
          <div className={`h-3 w-28 rounded ${isAfter ? 'shimmer-bar' : 'bg-white/10'}`} />
          <span className="text-[10px] font-mono text-slate-400">
            {isAfter ? `Shimmer ${speed}ms` : '정적 플레이스홀더'}
          </span>
        </div>
        <div className={`h-2.5 w-full rounded ${isAfter ? 'shimmer-bar' : 'bg-white/10'}`} />
        <div className={`h-2.5 w-2/3 rounded ${isAfter ? 'shimmer-bar' : 'bg-white/10'}`} />
      </div>

      <div className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-2.5 gap-2">
        <span className="text-xs text-slate-300">
          {isAfter ? '낙관적 상태 즉시 반영 (0ms)' : pending ? '서버 응답 대기 중 (750ms)...' : '응답 대기 후 반영'}
        </span>
        <motion.button
          type="button"
          onClick={toggleLike}
          whileTap={isAfter ? { scale: 0.85 } : undefined}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer shrink-0 ${
            liked
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              : 'bg-white/10 text-slate-200'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-rose-400 text-rose-400' : ''}`} />
          {liked ? 'Liked' : 'Like'}
        </motion.button>
      </div>
    </div>
  );
}

function MorphingStateButtonDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const timers = useRef<number[]>([]);
  const durationSec = (params.duration ?? 240) / 1000;

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const trigger = () => {
    if (status !== 'idle') return;
    setStatus('loading');
    const t1 = window.setTimeout(() => {
      setStatus('success');
      const t2 = window.setTimeout(() => setStatus('idle'), 1500);
      timers.current.push(t2);
    }, 850);
    timers.current.push(t1);
  };

  const bgClass =
    status === 'success'
      ? 'bg-emerald-400 text-slate-950 shadow-emerald-500/30'
      : status === 'loading'
        ? 'bg-sky-500/90 text-white shadow-sky-500/25'
        : 'bg-white text-slate-950 shadow-white/10';

  return (
    <div className="flex flex-col items-center justify-center gap-2.5 sm:gap-4 px-2">
      <p className="text-[11px] sm:text-xs text-slate-400 text-center">
        버튼을 눌러 <span className="text-slate-200">Idle → Saving → Saved</span> 변형을 비교하세요
      </p>
      {isAfter ? (
        <motion.button
          type="button"
          layout
          onClick={trigger}
          aria-live="polite"
          aria-busy={status === 'loading'}
          transition={{ duration: durationSec, ease: [0.16, 1, 0.3, 1] }}
          className={`h-11 px-5 rounded-full font-semibold text-xs sm:text-sm shadow-lg flex items-center justify-center overflow-hidden cursor-pointer ${bgClass}`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {status === 'idle' && (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.85 }}
                transition={{ duration: durationSec }}
                className="flex items-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                변경사항 저장
              </motion.span>
            )}
            {status === 'loading' && (
              <motion.span
                key="loading"
                initial={{ opacity: 0, y: 10, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.85 }}
                transition={{ duration: durationSec }}
                className="flex items-center gap-1.5 whitespace-nowrap"
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                저장 중...
              </motion.span>
            )}
            {status === 'success' && (
              <motion.span
                key="success"
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.85 }}
                transition={{ duration: durationSec }}
                className="flex items-center gap-1.5 whitespace-nowrap"
              >
                <Check className="w-4 h-4 stroke-[2.8]" />
                저장 완료
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      ) : (
        <button
          type="button"
          onClick={trigger}
          aria-live="polite"
          className="h-11 px-5 rounded-full bg-slate-600 text-white font-semibold text-xs sm:text-sm cursor-pointer"
        >
          {status === 'idle' ? '변경사항 저장' : status === 'loading' ? '저장 중...' : '저장 완료'}
        </button>
      )}
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `layout width morph + popLayout (${Math.round(durationSec * 1000)}ms)` : '텍스트만 즉시 교체됨'}
      </span>
    </div>
  );
}

function ErrorShakeNudgeDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [shakeCount, setShakeCount] = useState(0);
  const [hasError, setHasError] = useState(false);
  const amp = params.amplitude ?? 10;
  const durationSec = (params.duration ?? 380) / 1000;

  const triggerError = () => {
    setHasError(true);
    setShakeCount((c) => c + 1);
  };

  const keyframes = isAfter
    ? [0, -amp, amp, -amp * 0.6, amp * 0.6, -amp * 0.25, 0]
    : [0];

  return (
    <div className="w-full max-w-xs px-2 sm:px-4 flex flex-col items-center gap-3">
      <p className="text-xs text-slate-400 text-center">확인 버튼을 눌러 잘못된 입력 피드백을 비교하세요</p>
      <motion.div
        key={shakeCount}
        animate={hasError ? { x: keyframes } : { x: 0 }}
        transition={{ duration: durationSec, ease: 'easeInOut' }}
        className={`w-full rounded-xl border p-3 bg-white/[0.04] space-y-2.5 transition-colors ${
          hasError ? 'border-rose-500/80 shadow-lg shadow-rose-500/15' : 'border-white/15'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-mono text-slate-300 tracking-widest">PIN: • • • •</div>
          <button
            type="button"
            onClick={triggerError}
            className="px-3 py-1 rounded-lg bg-rose-500/90 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
          >
            오류 발생
          </button>
        </div>
        {hasError && (
          <div role="alert" className="flex items-center gap-1.5 text-[11px] text-rose-300">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>인증 코드가 일치하지 않습니다.</span>
          </div>
        )}
      </motion.div>
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `decay shake ±${amp}px · ${Math.round(durationSec * 1000)}ms` : '흔들림 없이 경고 문구만 표시'}
      </span>
    </div>
  );
}
