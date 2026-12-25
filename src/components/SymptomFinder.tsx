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
      <div
        className="rounded-2xl border p-6"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-mono mb-2" style={{ color: 'var(--accent)' }}>
          <Stethoscope className="w-4 h-4" />
          REVERSE DICTIONARY · SYMPTOM DIAGNOSIS
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          증상으로 패턴 처방받기
        </h1>
        <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>
          기법 이름이 떠오르지 않을 때, 결과물을 보며 느낀 아쉬움을 선택하면 바로 적용할 수 있는 패턴과 리뷰 문장을 추천합니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Symptom Selector */}
        <div className="lg:col-span-5 space-y-2.5">
          {SYMPTOMS.map((symptom) => {
            const active = symptom.id === activeSymptom.id;
            return (
              <button
                key={symptom.id}
                type="button"
                onClick={() => setSelectedId(symptom.id)}
                className="w-full text-left p-4 rounded-xl border cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                }}
              >
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {symptom.label}
                </div>
                <div className="text-xs mt-1 italic" style={{ color: 'var(--text-secondary)' }}>
                  {symptom.quote}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Prescription Result */}
        <div className="lg:col-span-7 space-y-4">
          <div
            className="rounded-2xl border p-5"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              원인 진단
            </div>
            <h2 className="text-lg font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
              {activeSymptom.label}
            </h2>
            <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activeSymptom.description}
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-mono px-1" style={{ color: 'var(--text-muted)' }}>
              추천 처방 패턴 ({recommendedPatterns.length})
            </div>
            {recommendedPatterns.map((pattern) => {
              const cat = CATEGORY_MAP[pattern.category];
              const sampleReview = pattern.reviews[0];
              return (
                <div
                  key={pattern.id}
                  className="rounded-2xl border p-5 space-y-3.5"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${cat.accentColor} 16%, transparent)`,
                            color: cat.accentColor,
                          }}
                        >
                          {pattern.code}
                        </span>
                        <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                          {pattern.nameEn}
                        </span>
                        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          ({pattern.nameKo})
                        </span>
                        {isLearned(pattern.id) && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-label="학습 완료" />
                        )}
                      </div>
                      <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {pattern.intent}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectPattern(pattern.id)}
                      className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      데모 보기 <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {sampleReview && (
                    <div
                      className="rounded-xl p-3.5 border space-y-2"
                      style={{
                        backgroundColor: 'var(--bg-surface-2)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                          <MessageSquareQuote className="w-3.5 h-3.5" />
                          리뷰할 때 이렇게 말해보세요
                        </span>
                        <button
                          type="button"
                          onClick={() => copyScript(pattern.id, sampleReview.script)}
                          className="text-[11px] font-mono flex items-center gap-1 px-2 py-0.5 rounded cursor-pointer"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {copiedId === pattern.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" /> 복사됨
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> 복사
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        “{sampleReview.script}”
                      </p>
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
