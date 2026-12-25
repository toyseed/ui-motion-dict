import { useMemo, useRef, useEffect } from 'react';
import { Search, CheckCircle2, ArrowUpRight, Sparkles, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { PATTERNS } from '../data/patterns';
import type { CategoryId, DomainTag, MotionPattern } from '../types/pattern';

interface PatternCatalogProps {
  search: string;
  onSearchChange: (v: string) => void;
  selectedCategory: CategoryId | 'all';
  onSelectCategory: (c: CategoryId | 'all') => void;
  selectedDomain: DomainTag | 'all';
  onSelectDomain: (d: DomainTag | 'all') => void;
  onSelectPattern: (id: string) => void;
  isLearned: (id: string) => boolean;
  onJumpToSymptoms: () => void;
}

const DOMAINS: Array<DomainTag | 'all'> = ['all', 'Web UI', 'App', 'Scroll', '3D · Three.js'];

export function PatternCatalog({
  search,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  selectedDomain,
  onSelectDomain,
  onSelectPattern,
  isLearned,
  onJumpToSymptoms,
}: PatternCatalogProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = document.activeElement as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (e.key === '/' && !isEditable) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PATTERNS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedDomain !== 'all' && !p.domains.includes(selectedDomain)) return false;
      if (!q) return true;
      const hay = [
        p.code,
        p.nameEn,
        p.nameKo,
        ...p.aliases,
        p.intent,
        ...p.reviews.map((r) => `${r.symptom} ${r.script}`),
        ...p.techKeywords.flatMap((g) => g.keywords),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [search, selectedCategory, selectedDomain]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Editorial Hero (flat on canvas — no redundant outer box) */}
      <section className="space-y-4 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="max-w-3xl space-y-2.5">
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <Sparkles className="w-3 h-3 shrink-0" />
            <span>WEB UI · APP · THREE.JS ENCYCLOPEDIA</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            결과물을 보고 <span style={{ color: 'var(--accent)' }}>정확한 기법 이름</span>으로 말할 수 있게
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            웹·앱 애니메이션과 3D 공간 연출(Three.js)의 핵심 기법 {PATTERNS.length}가지를
            <strong> Before/After 인터랙티브 데모</strong>와 <strong>실무 리뷰 표현</strong>으로 정리한 학습 사전입니다.
          </p>
        </div>

        {/* Search + Reverse Lookup CTA */}
        <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-1">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              ref={inputRef}
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="기법명, 증상, 키워드 검색 (예: Stagger, 뚝 끊김, Rim Light)"
              className="w-full h-11 pl-10 pr-10 rounded-xl border text-sm"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {search ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="검색어 지우기"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd
                className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono rounded border"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                /
              </kbd>
            )}
          </div>

          <button
            type="button"
            onClick={onJumpToSymptoms}
            className="h-11 px-4 rounded-xl border text-xs sm:text-sm font-medium shrink-0 cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            기법 이름을 모른다면? <span style={{ color: 'var(--accent)' }}>증상으로 찾기 →</span>
          </button>
        </div>
      </section>

      {/* Filters */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className="px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer whitespace-nowrap"
            style={{
              backgroundColor: selectedCategory === 'all' ? 'var(--accent-soft)' : 'var(--bg-surface)',
              borderColor: selectedCategory === 'all' ? 'var(--accent)' : 'var(--border-subtle)',
              color: selectedCategory === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
            }}
          >
            전체 ({PATTERNS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const count = PATTERNS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: active ? cat.accentColor : 'var(--border-subtle)',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.accentColor }} />
                <span>{cat.nameKo}</span>
                <span className="font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs mr-1 whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              도메인:
            </span>
            {DOMAINS.map((d) => {
              const active = selectedDomain === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => onSelectDomain(d)}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono border cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface-2)' : 'transparent',
                    borderColor: active ? 'var(--border-strong)' : 'var(--border-subtle)',
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {d === 'all' ? 'All' : d}
                </button>
              );
            })}
          </div>
          <div className="text-xs font-mono whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
            {filtered.length}개 패턴 표시 중
          </div>
        </div>
      </section>

      {/* Pattern Cards Grid */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-12 text-center space-y-2"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
            조건에 맞는 패턴이 없습니다.
          </p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            검색어를 지우거나 필터를 초기화해 보세요.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((pattern) => (
            <PatternCard
              key={pattern.id}
              pattern={pattern}
              learned={isLearned(pattern.id)}
              onClick={() => onSelectPattern(pattern.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function PatternCard({
  pattern,
  learned,
  onClick,
}: {
  pattern: MotionPattern;
  learned: boolean;
  onClick: () => void;
}) {
  const cat = CATEGORY_MAP[pattern.category];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer hover:shadow-lg transition-all"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold"
              style={{
                backgroundColor: `color-mix(in srgb, ${cat.accentColor} 16%, transparent)`,
                color: cat.accentColor,
              }}
            >
              {pattern.code}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {cat.nameKo}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {learned && (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-label="학습 완료" />
            )}
            <ArrowUpRight
              className="w-4 h-4 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
        </div>

        <div>
          <h2 className="text-base font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {pattern.nameEn}
          </h2>
          <div className="text-xs font-medium mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {pattern.nameKo}
          </div>
        </div>

        <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
          {pattern.intent}
        </p>
      </div>

      <div className="space-y-2.5 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex flex-wrap gap-1.5">
          {pattern.domains.map((d) => (
            <span
              key={d}
              className="px-2 py-0.5 rounded text-[10px] font-mono"
              style={{
                backgroundColor: 'var(--bg-surface-2)',
                color: 'var(--text-secondary)',
              }}
            >
              {d}
            </span>
          ))}
          <span
            className="px-2 py-0.5 rounded text-[10px] font-mono ml-auto"
            style={{ color: 'var(--text-muted)' }}
          >
            {pattern.difficulty}
          </span>
        </div>
      </div>
    </button>
  );
}
