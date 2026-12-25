import { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sliders,
  CheckCircle2,
  Circle,
  MessageSquareQuote,
  AlertTriangle,
  Link2,
  Code2,
  Copy,
  Check,
  Columns2,
  Sparkles,
  Eye,
} from 'lucide-react';
import type { MotionPattern } from '../types/pattern';
import { CATEGORY_MAP } from '../data/categories';
import { PATTERNS, PATTERN_MAP } from '../data/patterns';
import { DemoRenderer } from './demos/DemoRenderer';

interface PatternDetailProps {
  pattern: MotionPattern;
  learned: boolean;
  onToggleLearned: (id: string) => void;
  onBack: () => void;
  onSelectPattern: (id: string) => void;
}

type StageView = 'after' | 'before' | 'split';

function buildDefaultParams(pattern: MotionPattern): Record<string, number> {
  return Object.fromEntries(pattern.params.map((p) => [p.key, p.defaultValue]));
}

function formatParamValue(val: number, step: number, unit?: string): string {
  const num = Number.isInteger(step) ? String(Math.round(val)) : val.toFixed(step < 0.01 ? 3 : 2);
  return unit ? `${num}${unit}` : num;
}

export function PatternDetail({
  pattern,
  learned,
  onToggleLearned,
  onBack,
  onSelectPattern,
}: PatternDetailProps) {
  const cat = CATEGORY_MAP[pattern.category];
  const demoMode = pattern.demoMode ?? (pattern.category === 'spatial-3d' ? '3d' : 'replay');
  const is3D = demoMode === '3d';

  const [stageView, setStageView] = useState<StageView>('after');
  const [holdingBefore, setHoldingBefore] = useState(false);
  const [params, setParams] = useState<Record<string, number>>(() => buildDefaultParams(pattern));
  const [replayKey, setReplayKey] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [codeCopied, setCodeCopied] = useState(false);
  const [specCopied, setSpecCopied] = useState(false);

  useEffect(() => {
    setParams(buildDefaultParams(pattern));
    setStageView('after');
    setHoldingBefore(false);
    setReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pattern]);

  const currentIndex = PATTERNS.findIndex((p) => p.id === pattern.id);
  const prevPattern = currentIndex > 0 ? PATTERNS[currentIndex - 1] : null;
  const nextPattern = currentIndex < PATTERNS.length - 1 ? PATTERNS[currentIndex + 1] : null;

  const updateParam = (key: string, val: number) => {
    setParams((prev) => ({ ...prev, [key]: val }));
  };

  const resetParams = () => {
    setParams(buildDefaultParams(pattern));
    setReplayKey((k) => k + 1);
  };

  const liveCode = useMemo(() => {
    if (pattern.codeSnippet.renderCode) {
      return pattern.codeSnippet.renderCode(params);
    }
    return pattern.codeSnippet.code;
  }, [pattern, params]);

  const buildHandoffSpec = () => {
    const paramSummary =
      pattern.params.length > 0
        ? pattern.params
            .map((d) => `- ${d.label} (${d.key}): ${formatParamValue(params[d.key] ?? d.defaultValue, d.step, d.unit)}`)
            .join('\n')
        : '- 기본 파라미터 적용';
    const keywords = pattern.techKeywords
      .map((g) => `${g.stack}: ${g.keywords.join(', ')}`)
      .join(' | ');
    const leadReview = pattern.reviews[0]?.script ?? pattern.intent;

    return [
      `[${pattern.code}] ${pattern.nameEn} (${pattern.nameKo})`,
      `의도: ${pattern.intent}`,
      `권장 파라미터:`,
      paramSummary,
      `구현 키워드: ${keywords}`,
      `리뷰/요청 문구: "${leadReview}"`,
    ].join('\n');
  };

  const copyText = async (text: string, onDone: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onDone();
    } catch {
      // Ignore clipboard failures
    }
  };

  const relatedPatterns = pattern.relatedIds
    .map((id) => PATTERN_MAP[id])
    .filter(Boolean);

  const effectiveSingleMode: 'before' | 'after' =
    holdingBefore ? 'before' : stageView === 'before' ? 'before' : 'after';

  return (
    <article className="space-y-6 sm:space-y-8 pb-10 sm:pb-14">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="sm:hidden">목록</span>
          <span className="hidden sm:inline">목록으로 돌아가기</span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              copyText(buildHandoffSpec(), () => {
                setSpecCopied(true);
                setTimeout(() => setSpecCopied(false), 1800);
              })
            }
            className="px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
            title="현재 조절한 파라미터와 구현 키워드를 개발자·AI 전달용 스펙으로 복사"
          >
            {specCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> 복사됨
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className="sm:hidden">스펙 복사</span>
                <span className="hidden sm:inline">개발자·AI 스펙 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleLearned(pattern.id)}
            className="px-2.5 sm:px-3.5 py-1.5 rounded-lg border text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            style={{
              backgroundColor: learned ? 'rgba(52, 211, 153, 0.14)' : 'var(--bg-surface)',
              borderColor: learned ? 'rgba(52, 211, 153, 0.5)' : 'var(--border-subtle)',
              color: learned ? '#34d399' : 'var(--text-secondary)',
            }}
          >
            {learned ? (
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            ) : (
              <Circle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            )}
            <span className="sm:hidden">{learned ? '완료' : '체크'}</span>
            <span className="hidden sm:inline">{learned ? '학습 완료됨' : '학습 완료 체크'}</span>
          </button>
        </div>
      </div>

      {/* Editorial Header (flat on canvas — no redundant outer box) */}
      <header className="space-y-3 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span
            className="px-2 py-0.5 rounded-md text-[11px] sm:text-xs font-mono font-bold whitespace-nowrap"
            style={{
              backgroundColor: `color-mix(in srgb, ${cat.accentColor} 16%, transparent)`,
              color: cat.accentColor,
            }}
          >
            {pattern.code}
          </span>
          <span className="text-xs font-medium whitespace-nowrap" style={{ color: 'var(--text-secondary)' }}>
            {cat.nameKo}
            <span className="hidden sm:inline"> · {cat.nameEn}</span>
          </span>
          <span className="text-xs whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
            · {pattern.difficulty}
          </span>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {pattern.nameEn}
          </h1>
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-sm sm:text-base font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {pattern.nameKo}
            </span>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {pattern.aliases.join(' · ')}
            </span>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: 'var(--text-primary)' }}>
          {pattern.intent}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {pattern.domains.map((d) => (
            <span
              key={d}
              className="px-2 py-0.5 rounded-md text-[11px] font-mono whitespace-nowrap"
              style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-primary)' }}
            >
              {d}
            </span>
          ))}
          {pattern.phases.map((ph) => (
            <span
              key={ph}
              className="px-2 py-0.5 rounded-md text-[11px] border whitespace-nowrap"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              {ph}
            </span>
          ))}
        </div>
      </header>

      {/* Interactive Before / After Playground (Single unified frame with flat internal dividers) */}
      <section
        className="rounded-2xl border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        {/* Toolbar */}
        <div
          className="px-3 sm:px-5 py-2.5 sm:py-3 border-b flex items-center justify-between gap-2"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
              Live Interactive Playground
            </span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto">
            <div
              className="inline-flex p-0.5 rounded-lg border shrink-0"
              style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => {
                  setStageView('after');
                  setReplayKey((k) => k + 1);
                }}
                className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: stageView === 'after' ? 'var(--accent)' : 'transparent',
                  color: stageView === 'after' ? '#090b10' : 'var(--text-secondary)',
                }}
              >
                After<span className="hidden sm:inline"> (적용)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStageView('before');
                  setReplayKey((k) => k + 1);
                }}
                className="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: stageView === 'before' ? 'var(--border-strong)' : 'transparent',
                  color: stageView === 'before' ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                Before<span className="hidden sm:inline"> (미적용)</span>
              </button>
              {!is3D && (
                <button
                  type="button"
                  onClick={() => {
                    setStageView('split');
                    setReplayKey((k) => k + 1);
                  }}
                  className="px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: stageView === 'split' ? 'var(--accent-soft)' : 'transparent',
                    color: stageView === 'split' ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  <Columns2 className="w-3 h-3 shrink-0" />
                  <span className="sm:hidden">비교</span>
                  <span className="hidden sm:inline">나란히</span>
                </button>
              )}
            </div>

            {demoMode === 'replay' && (
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-surface-2)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">재생</span>
                <span className="hidden sm:inline">다시 재생</span>
              </button>
            )}

            {demoMode === 'interactive' && (
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-surface-2)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">리셋</span>
                <span className="hidden sm:inline">상태 초기화</span>
              </button>
            )}

            {is3D && stageView === 'after' && (
              <button
                type="button"
                onPointerDown={() => setHoldingBefore(true)}
                onPointerUp={() => setHoldingBefore(false)}
                onPointerLeave={() => setHoldingBefore(false)}
                onPointerCancel={() => setHoldingBefore(false)}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setHoldingBefore(true);
                  }
                }}
                onKeyUp={() => setHoldingBefore(false)}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1 sm:gap-1.5 cursor-pointer select-none whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: holdingBefore ? 'var(--accent-soft)' : 'var(--bg-surface-2)',
                  borderColor: holdingBefore ? 'var(--accent)' : 'var(--border-subtle)',
                  color: holdingBefore ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                <Eye className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">{holdingBefore ? 'Before 중' : '꾹 눌러 비교'}</span>
                <span className="hidden sm:inline">
                  {holdingBefore ? 'Before 비교 중...' : '길게 눌러 Before 비교'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Stage Area — flush inside playground container (no nested card border) */}
        {stageView === 'split' && !is3D ? (
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10 demo-stage-grid">
            <div className="min-h-[136px] sm:min-h-[240px] p-3 sm:p-5 flex flex-col">
              <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 mb-1.5 sm:mb-2">
                BEFORE · 미적용
              </div>
              <div className="flex-1 flex items-center justify-center">
                <DemoRenderer
                  patternId={pattern.id}
                  category={pattern.category}
                  mode="before"
                  params={params}
                  replayKey={replayKey}
                  onParamChange={updateParam}
                />
              </div>
            </div>
            <div className="min-h-[136px] sm:min-h-[240px] p-3 sm:p-5 flex flex-col">
              <div className="text-[10px] sm:text-[11px] font-mono text-sky-400 mb-1.5 sm:mb-2">
                AFTER · {pattern.nameEn}
              </div>
              <div className="flex-1 flex items-center justify-center">
                <DemoRenderer
                  patternId={pattern.id}
                  category={pattern.category}
                  mode="after"
                  params={params}
                  replayKey={replayKey}
                  onParamChange={updateParam}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="demo-stage-grid min-h-[172px] sm:min-h-[260px] p-3 sm:p-6 flex items-center justify-center">
            <DemoRenderer
              patternId={pattern.id}
              category={pattern.category}
              mode={effectiveSingleMode}
              params={params}
              replayKey={replayKey}
              onParamChange={updateParam}
            />
          </div>
        )}

        {/* Parameter Sliders — flat band separated by border-t */}
        {pattern.params.length > 0 && (
          <div
            className="border-t px-3.5 sm:px-5 py-3 sm:py-4 space-y-2.5 sm:space-y-3"
            style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                <Sliders className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                <span>파라미터 실시간 조절</span>
              </div>
              <button
                type="button"
                onClick={resetParams}
                className="text-[11px] font-mono hover:underline cursor-pointer whitespace-nowrap shrink-0"
                style={{ color: 'var(--text-muted)' }}
              >
                기본값 복원
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
              {pattern.params.map((def) => {
                const val = params[def.key] ?? def.defaultValue;
                return (
                  <label key={def.key} className="block space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span style={{ color: 'var(--text-secondary)' }}>{def.label}</span>
                      <span className="font-mono font-semibold whitespace-nowrap shrink-0" style={{ color: 'var(--text-primary)' }}>
                        {formatParamValue(val, def.step, def.unit)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={def.min}
                      max={def.max}
                      step={def.step}
                      value={val}
                      onChange={(e) => updateParam(def.key, parseFloat(e.target.value))}
                      className="w-full cursor-pointer"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        )}

        {/* Before / After Comparison Notes — clean divided strip instead of nested cards */}
        <div
          className="border-t grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="px-3.5 sm:px-5 py-3 sm:py-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="text-[10px] sm:text-[11px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
              Before · 적용 전
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {pattern.beforeSummary}
            </p>
          </div>
          <div
            className="px-3.5 sm:px-5 py-3 sm:py-3.5"
            style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-[10px] sm:text-[11px] font-mono uppercase mb-1" style={{ color: 'var(--accent)' }}>
              After · 적용 후
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              {pattern.afterSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Review Scripts — section heading on canvas, 1-level cards only */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <MessageSquareQuote className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            실무 리뷰 & 피드백 표현 가이드
          </h2>
        </div>

        <div className="space-y-3">
          {pattern.reviews.map((rev, idx) => (
            <div
              key={idx}
              className="rounded-xl border p-4 sm:p-5 space-y-2.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium min-w-0" style={{ color: 'var(--text-muted)' }}>
                  {rev.context}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(rev.script, () => {
                      setCopiedIdx(idx);
                      setTimeout(() => setCopiedIdx(null), 1500);
                    })
                  }
                  className="text-xs font-medium flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-surface-2)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> 복사됨
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                      <span className="sm:hidden">복사</span>
                      <span className="hidden sm:inline">문장 복사</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                <span className="font-semibold" style={{ color: 'var(--text-muted)' }}>증상 · </span>
                “{rev.symptom}”
              </p>
              <blockquote
                className="border-l-2 pl-3 text-sm font-medium leading-relaxed"
                style={{ borderColor: 'var(--accent)', color: 'var(--text-primary)' }}
              >
                “{rev.script}”
              </blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* Principle & Anti-Patterns — single 2-column divided surface */}
      <section
        className="rounded-2xl border grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="p-4 sm:p-6 space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            왜 효과적인가? (원리)
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {pattern.principle}
          </p>
        </div>

        <div className="p-4 sm:p-6 space-y-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              안티패턴 · 주의사항
            </h2>
          </div>
          <ul className="space-y-2 text-sm leading-relaxed list-disc pl-4" style={{ color: 'var(--text-secondary)' }}>
            {pattern.antiPatterns.map((ap, i) => (
              <li key={i}>{ap}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tech Keywords & Live Collapsible Code Snippet */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              구현 키워드 (개발자·AI 전달용)
            </h2>
          </div>
          {pattern.codeSnippet.renderCode && (
            <span
              className="text-[11px] font-mono px-2 py-0.5 rounded-full whitespace-nowrap"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              슬라이더 수치 반영
            </span>
          )}
        </div>

        <div
          className="rounded-2xl border overflow-hidden"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="p-4 sm:p-5 flex flex-wrap gap-x-6 gap-y-3.5">
            {pattern.techKeywords.map((group) => (
              <div key={group.stack} className="space-y-1.5">
                <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                  {group.stack}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.keywords.map((kw) => (
                    <code
                      key={kw}
                      className="px-2 py-1 rounded-md text-xs"
                      style={{
                        backgroundColor: 'var(--bg-surface-2)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {kw}
                    </code>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <details className="border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <summary
              className="px-4 sm:px-5 py-3 text-xs font-medium cursor-pointer select-none"
              style={{ color: 'var(--accent)' }}
            >
              참고 코드 스니펫 보기 — {pattern.codeSnippet.title}
            </summary>
            <div className="bg-[#0b0f19] border-t border-white/10">
              <div className="px-4 py-2 border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{pattern.codeSnippet.lang.toUpperCase()}</span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(liveCode, () => {
                      setCodeCopied(true);
                      setTimeout(() => setCodeCopied(false), 1500);
                    })
                  }
                  className="flex items-center gap-1 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  {codeCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {codeCopied ? '복사됨' : '코드 복사'}
                </button>
              </div>
              <pre className="p-4 text-xs text-slate-200 overflow-x-auto leading-relaxed">
                <code>{liveCode}</code>
              </pre>
            </div>
          </details>
        </div>
      </section>

      {/* Related Patterns — directly on canvas, zero nested box */}
      {relatedPatterns.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
              함께 쓰기 좋은 짝꿍 패턴
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedPatterns.map((rel) => {
              const relCat = CATEGORY_MAP[rel.category];
              return (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectPattern(rel.id)}
                  className="px-3 py-2 rounded-xl border text-left hover:shadow-sm transition-all cursor-pointer flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: relCat.accentColor }} />
                  <span className="text-xs font-mono opacity-80 whitespace-nowrap" style={{ color: relCat.accentColor }}>
                    {rel.code}
                  </span>
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {rel.nameEn}
                  </span>
                  <span className="text-[11px] hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
                    ({rel.nameKo})
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Prev / Next Navigation */}
      <nav aria-label="이전/다음 패턴" className="grid grid-cols-2 gap-2.5 sm:gap-3 pt-2">
        {prevPattern ? (
          <button
            type="button"
            onClick={() => onSelectPattern(prevPattern.id)}
            className="p-3 sm:p-4 rounded-xl border text-left flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <ArrowLeft className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                이전 · {prevPattern.code}
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {prevPattern.nameEn}
              </div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextPattern && (
          <button
            type="button"
            onClick={() => onSelectPattern(nextPattern.id)}
            className="p-3 sm:p-4 rounded-xl border text-right flex items-center justify-end gap-2 sm:gap-3 cursor-pointer min-w-0"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                다음 · {nextPattern.code}
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {nextPattern.nameEn}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          </button>
        )}
      </nav>
    </article>
  );
}
