import { useState } from 'react';
import { Stethoscope, ArrowRight, MessageSquareQuote, Copy, Check, CheckCircle2 } from 'lucide-react';
import { SYMPTOMS } from '../data/symptoms';
import { PATTERN_MAP } from '../data/patterns';
import { CATEGORY_MAP } from '../data/categories';

interface SymptomFinderProps {
  onSelectPattern: (id: string) => void;
  isLearned: (id: string) => boolean;
}

export function SymptomFinder({ onSelectPattern, isLearned }: SymptomFinderProps) {
  const [selectedId, setSelectedId] = useState<string>(SYMPTOMS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSymptom = SYMPTOMS.find((s) => s.id === selectedId) ?? SYMPTOMS[0];
  const recommendedPatterns = activeSymptom.recommendedIds
    .map((id) => PATTERN_MAP[id])
    .filter(Boolean);

  const copyScript = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="space-y-6">
      {/* Editorial Intro Header (flat on canvas) */}
      <header className="space-y-2 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--accent)' }}>
          <Stethoscope className="w-4 h-4 shrink-0" />
          REVERSE DICTIONARY · SYMPTOM DIAGNOSIS
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          증상으로 패턴 처방받기
        </h1>
        <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          기법 이름이 떠오르지 않을 때, 결과물을 보며 느낀 아쉬움을 선택하면 바로 적용할 수 있는 패턴과 리뷰 문장을 추천합니다.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Symptom Selector */}
        <div className="lg:col-span-5 space-y-2">
          {SYMPTOMS.map((symptom) => {
            const active = symptom.id === activeSymptom.id;
            return (
              <button
                key={symptom.id}
                type="button"
                onClick={() => setSelectedId(symptom.id)}
                className="w-full text-left px-3.5 py-3 sm:p-4 rounded-xl border cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {symptom.label}
                </div>
                <div className="text-xs mt-1 italic leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {symptom.quote}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Prescription Result */}
        <div className="lg:col-span-7 space-y-5">
          {/* Diagnosis callout — clean left accent bar instead of heavy extra box */}
          <div className="border-l-2 pl-4 py-0.5 space-y-1" style={{ borderColor: 'var(--accent)' }}>
            <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              원인 진단
            </div>
            <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              {activeSymptom.label}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activeSymptom.description}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
              추천 처방 패턴 ({recommendedPatterns.length})
            </div>
            {recommendedPatterns.map((pattern) => {
              const cat = CATEGORY_MAP[pattern.category];
              const sampleReview = pattern.reviews[0];
              return (
                <div
                  key={pattern.id}
                  className="rounded-xl border p-4 sm:p-5 space-y-3"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold whitespace-nowrap"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${cat.accentColor} 16%, transparent)`,
                            color: cat.accentColor,
                          }}
                        >
                          {pattern.code}
                        </span>
                        {isLearned(pattern.id) && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-label="학습 완료" />
                        )}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-sm sm:text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                          {pattern.nameEn}
                        </span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {pattern.nameKo}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPattern(pattern.id)}
                      className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      데모 <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {pattern.intent}
                  </p>

                  {/* Flat review section separated by border-t (no nested card) */}
                  {sampleReview && (
                    <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium flex items-center gap-1.5 min-w-0" style={{ color: 'var(--text-muted)' }}>
                          <MessageSquareQuote className="w-3.5 h-3.5 shrink-0" />
                          <span>리뷰할 때 이렇게 말해보세요</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => copyScript(pattern.id, sampleReview.script)}
                          className="text-xs font-medium flex items-center gap-1 px-2 py-0.5 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                          style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-secondary)' }}
                        >
                          {copiedId === pattern.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400 shrink-0" /> 복사됨
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 shrink-0" /> 복사
                            </>
                          )}
                        </button>
                      </div>
                      <blockquote
                        className="border-l-2 pl-3 text-xs sm:text-sm leading-relaxed"
                        style={{ borderColor: 'var(--accent)', color: 'var(--text-primary)' }}
                      >
                        “{sampleReview.script}”
                      </blockquote>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
