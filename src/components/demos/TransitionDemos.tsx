import { useState, useId } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'motion/react';
import { Plus, X, ArrowLeft, ArrowRight, Layers, ChevronDown } from 'lucide-react';
import type { DemoProps } from './TimingDemos';

export function TransitionDemo({ patternId, mode, params, replayKey }: DemoProps) {
  const isAfter = mode === 'after';

  if (patternId === 'shared-element-morph') {
    return <SharedElementDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'mask-clip-reveal') {
    return <MaskRevealDemo isAfter={isAfter} params={params} replayKey={replayKey} />;
  }
  if (patternId === 'directional-continuity') {
    return <DirectionalDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'cross-zoom-dissolve') {
    return <CrossZoomDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'shared-indicator-pill') {
    return <SharedIndicatorDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  if (patternId === 'dynamic-height-accordion') {
    return <DynamicHeightAccordionDemo key={replayKey} isAfter={isAfter} params={params} />;
  }
  return <ContainerTransformDemo key={replayKey} isAfter={isAfter} params={params} />;
}

function SharedElementDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const scopeId = useId();
  const duration = (params.duration ?? 380) / 1000;
  const cards = [
    { id: 1, title: 'Spatial Rig', tag: '3D', gradient: 'from-sky-500 to-indigo-600' },
    { id: 2, title: 'Motion Lab', tag: 'UI', gradient: 'from-violet-500 to-fuchsia-600' },
  ];

  return (
    <LayoutGroup id={scopeId}>
      <div className="w-full max-w-sm px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
        <p className="text-[11px] sm:text-xs text-slate-400">카드를 클릭해 상세 전환을 비교하세요</p>
        <div className="relative w-full h-32 sm:h-44 rounded-xl bg-white/[0.03] border border-white/10 p-2.5 sm:p-3 flex items-center justify-center">
          {selected === null ? (
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
              {cards.map((c) => (
                <motion.button
                  key={c.id}
                  type="button"
                  layoutId={isAfter ? `shared-card-${scopeId}-${c.id}` : undefined}
                  transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelected(c.id)}
                  className={`h-24 sm:h-28 rounded-xl bg-gradient-to-br ${c.gradient} p-2.5 sm:p-3 text-left flex flex-col justify-between cursor-pointer`}
                >
                  <span className="text-[10px] font-mono bg-black/25 px-1.5 py-0.5 rounded w-fit text-white">
                    {c.tag}
                  </span>
                  <span className="text-sm font-semibold text-white">{c.title}</span>
                </motion.button>
              ))}
            </div>
          ) : (
            (() => {
              const c = cards.find((x) => x.id === selected)!;
              return (
                <motion.div
                  layoutId={isAfter ? `shared-card-${scopeId}-${c.id}` : undefined}
                  transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full h-full rounded-xl bg-gradient-to-br ${c.gradient} p-4 flex flex-col justify-between text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono bg-black/25 px-2 py-0.5 rounded">{c.tag} DETAIL</span>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      className="p-1 rounded-lg bg-black/25 hover:bg-black/40 cursor-pointer"
                      aria-label="닫기"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div>
                    <div className="text-base font-bold">{c.title}</div>
                    <div className="text-xs text-white/80 mt-0.5">
                      {isAfter ? '공유 요소가 연속적으로 확장됨' : '연결 없이 화면이 즉시 교체됨'}
                    </div>
                  </div>
                </motion.div>
              );
            })()
          )}
        </div>
      </div>
    </LayoutGroup>
  );
}

function MaskRevealDemo({
  isAfter,
  params,
  replayKey,
}: {
  isAfter: boolean;
  params: Record<string, number>;
  replayKey: number;
}) {
  const duration = (params.duration ?? 600) / 1000;
  const stagger = (params.stagger ?? 70) / 1000;
  const lines = ['DESIGN MOTION', 'LIKE ARCHITECTURE'];

  return (
    <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 px-2 sm:px-4">
      <div className="flex flex-col items-center gap-0.5 sm:gap-1">
        {lines.map((line, i) => (
          <div key={line} className={isAfter ? 'overflow-hidden py-0.5' : 'py-0.5'}>
            <motion.div
              key={`${replayKey}-${isAfter}-${duration}-${stagger}-${line}`}
              initial={
                isAfter
                  ? { y: '115%', clipPath: 'inset(0 0 100% 0)' }
                  : { opacity: 0 }
              }
              animate={
                isAfter
                  ? { y: '0%', clipPath: 'inset(0 0 0% 0)' }
                  : { opacity: 1 }
              }
              transition={{
                delay: isAfter ? i * stagger : 0,
                duration,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-xl sm:text-3xl font-bold tracking-tight text-white text-center"
            >
              {line}
            </motion.div>
          </div>
        ))}
      </div>
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? 'clip-path + overflow mask slide' : '단순 opacity 0 → 1 fade'}
      </span>
    </div>
  );
}

function DirectionalDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [[step, dir], setStep] = useState<[number, number]>([0, 1]);
  const offset = params.offset ?? 48;
  const duration = (params.duration ?? 270) / 1000;
  const tabs = ['01. Discover', '02. Define', '03. Deliver'];

  const go = (next: number) => {
    if (next === step || next < 0 || next >= tabs.length) return;
    setStep([next, next > step ? 1 : -1]);
  };

  return (
    <div className="w-full max-w-sm px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
      <div className="flex gap-1.5 bg-white/5 p-1 rounded-lg border border-white/10">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => go(i)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
              step === i ? 'bg-violet-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {t.split(' ')[0]}
          </button>
        ))}
      </div>
      <div className="w-full h-18 sm:h-24 rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden relative flex items-center justify-center">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={`${step}-${isAfter}`}
            custom={dir}
            initial={isAfter ? { x: dir * offset, opacity: 0 } : { opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={isAfter ? { x: dir * -offset, opacity: 0 } : { opacity: 0 }}
            transition={{ duration: isAfter ? duration : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <div className="text-base font-semibold text-white">{tabs[step]}</div>
            <div className="text-[11px] font-mono text-violet-300 mt-1">
              {isAfter ? `direction: ${dir > 0 ? '+1 (오른쪽 진입)' : '-1 (왼쪽 진입)'}` : '방향 축 없음 (단순 교체)'}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => go(step - 1)}
          disabled={step === 0}
          className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-slate-200 disabled:opacity-30 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> 이전
        </button>
        <button
          type="button"
          onClick={() => go(step + 1)}
          disabled={step === tabs.length - 1}
          className="px-2.5 py-1 rounded-lg bg-white/10 text-xs text-slate-200 disabled:opacity-30 flex items-center gap-1 cursor-pointer"
        >
          다음 <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function CrossZoomDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [depth, setDepth] = useState<0 | 1>(0);
  const delta = (params.zoomDelta ?? 6) / 100;
  const blurPx = params.blur ?? 4;

  return (
    <div className="w-full max-w-sm px-1 sm:px-4 flex flex-col items-center gap-2 sm:gap-3">
      <div className="w-full h-28 sm:h-36 rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden relative flex items-center justify-center p-3 sm:p-4">
        <AnimatePresence mode="wait">
          {depth === 0 ? (
            <motion.div
              key="root"
              initial={isAfter ? { opacity: 0, scale: 1 - delta, filter: `blur(${blurPx}px)` } : { opacity: 1 }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={isAfter ? { opacity: 0, scale: 1 - delta, filter: `blur(${blurPx}px)` } : { opacity: 0 }}
              transition={{ duration: isAfter ? 0.3 : 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center gap-2"
            >
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <Layers className="w-3.5 h-3.5" /> LEVEL 01 · OVERVIEW
              </div>
              <button
                type="button"
                onClick={() => setDepth(1)}
                className="px-4 py-2 rounded-lg bg-violet-500 text-white text-xs font-semibold cursor-pointer"
              >
                하위 계층으로 진입 →
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="child"
              initial={isAfter ? { opacity: 0, scale: 1 + delta, filter: `blur(${blurPx}px)` } : { opacity: 1 }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={isAfter ? { opacity: 0, scale: 1 + delta, filter: `blur(${blurPx}px)` } : { opacity: 0 }}
              transition={{ duration: isAfter ? 0.3 : 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center gap-2"
            >
              <div className="text-xs text-violet-300 font-mono">LEVEL 02 · INSPECTOR</div>
              <button
                type="button"
                onClick={() => setDepth(0)}
                className="px-4 py-2 rounded-lg bg-white/15 text-white text-xs font-semibold cursor-pointer"
              >
                ← 상위로 빠져나오기
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <span className="text-[11px] font-mono text-slate-400">
        {isAfter ? `Z-Axis scale ±${Math.round(delta * 100)}% + blur ${blurPx}px` : '깊이 변화 없이 즉시 전환'}
      </span>
    </div>
  );
}

function ContainerTransformDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [open, setOpen] = useState(false);
  const stiffness = params.stiffness ?? 340;

  return (
    <div className="w-full max-w-sm h-32 sm:h-44 relative flex items-end justify-end p-3 sm:p-4 rounded-xl bg-white/[0.03] border border-white/10">
      <div className="absolute top-2.5 sm:top-3 left-3 sm:left-4 text-[11px] text-slate-400">
        우측 하단 트리거를 클릭하세요
      </div>
      {isAfter ? (
        <motion.div
          layout
          transition={{ type: 'spring', stiffness, damping: 28 }}
          style={{ borderRadius: open ? 16 : 999 }}
          className={`bg-violet-600 text-white shadow-xl overflow-hidden ${
            open ? 'w-full h-24 sm:h-32 p-3 sm:p-3.5' : 'w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center'
          }`}
        >
          {open ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 }}
              className="h-full flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Quick Note</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-md bg-white/15 hover:bg-white/25 cursor-pointer"
                  aria-label="닫기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-violet-100">
                버튼 컨테이너 자체가 시트로 확장되어 출처가 명확합니다.
              </p>
            </motion.div>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="w-full h-full flex items-center justify-center cursor-pointer"
              aria-label="열기"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </motion.div>
      ) : (
        <>
          {open && (
            <div className="absolute inset-4 rounded-2xl bg-violet-600 text-white p-3.5 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Quick Note</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-md bg-white/15 cursor-pointer"
                  aria-label="닫기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-violet-100">
                트리거와 무관하게 갑자기 팝업이 뜹니다.
              </p>
            </div>
          )}
          {!open && (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="w-12 h-12 rounded-full bg-violet-600 text-white flex items-center justify-center cursor-pointer"
              aria-label="열기"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </>
      )}
    </div>
  );
}

function SharedIndicatorDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [active, setActive] = useState('overview');
  const scopeId = useId();
  const stiffness = params.stiffness ?? 400;
  const damping = params.damping ?? 30;
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'motion', label: 'Motion' },
    { id: 'tokens', label: 'Tokens' },
    { id: 'specs', label: 'Specs' },
  ];

  return (
    <LayoutGroup id={scopeId}>
      <div className="w-full max-w-md px-1 sm:px-4 flex flex-col items-center gap-2.5 sm:gap-4">
        <p className="text-[11px] sm:text-xs text-slate-400">탭을 눌러 활성 필(Pill)의 이동 연속성을 비교하세요</p>
        <div
          role="tablist"
          aria-label="슬라이딩 인디케이터 데모"
          className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-white/[0.05] border border-white/10"
        >
          {tabs.map((tab) => {
            const isSelected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActive(tab.id)}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                  isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isSelected &&
                  (isAfter ? (
                    <motion.span
                      layoutId={`sliding-pill-${scopeId}`}
                      transition={{ type: 'spring', stiffness, damping }}
                      className="absolute inset-0 rounded-xl bg-violet-500 shadow-lg shadow-violet-500/30"
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-xl bg-slate-600" />
                  ))}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="text-[11px] font-mono text-slate-400 text-center">
          {isAfter
            ? `shared layoutId spring(${stiffness}, ${damping})`
            : '인디케이터 보간 없이 즉시 배경 전환'}
        </span>
      </div>
    </LayoutGroup>
  );
}

function DynamicHeightAccordionDemo({
  isAfter,
  params,
}: {
  isAfter: boolean;
  params: Record<string, number>;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const duration = Math.round(params.duration ?? 320);
  const items = [
    {
      q: '왜 max-height: 999px을 피해야 하나요?',
      a: '실제 콘텐츠보다 훨씬 큰 max-height를 쓰면 닫힐 때 빈 구간을 먼저 줄이느라 눈에 띄는 지연(Lag)이 발생합니다.',
    },
    {
      q: 'grid-template-rows 0fr → 1fr의 장점은?',
      a: '콘텐츠 길이가 몇 줄이든 고유 높이(auto)에 맞춰 정확히 보간되며 브라우저 호환성이 뛰어납니다.',
    },
  ];

  return (
    <div className="w-full max-w-sm px-2 sm:px-4 flex flex-col gap-2.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-semibold text-white cursor-pointer hover:bg-white/[0.03]"
            >
              <span>{item.q}</span>
              <ChevronDown
                className="w-4 h-4 text-violet-300 shrink-0"
                style={{
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: isAfter ? `transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)` : 'none',
                }}
              />
            </button>
            {isAfter ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateRows: isOpen ? '1fr' : '0fr',
                  transition: `grid-template-rows ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
                }}
              >
                <div className="overflow-hidden">
                  <p
                    className="px-3.5 pb-3 text-[11px] leading-relaxed text-slate-300"
                    style={{
                      opacity: isOpen ? 1 : 0,
                      transition: `opacity ${Math.round(duration * 0.8)}ms ease-out`,
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            ) : (
              isOpen && (
                <p className="px-3.5 pb-3 text-[11px] leading-relaxed text-slate-300">
                  {item.a}
                </p>
              )
            )}
          </div>
        );
      })}
      <span className="text-[11px] font-mono text-slate-400 text-center pt-1">
        {isAfter ? `grid-template-rows 0fr↔1fr (${duration}ms)` : '높이 보간 없이 즉시 펼침/접힘'}
      </span>
    </div>
  );
}
