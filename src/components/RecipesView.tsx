import { Layers, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { PATTERN_RECIPES, CATEGORY_MAP } from '../data/categories';
import { PATTERN_MAP } from '../data/patterns';

interface RecipesViewProps {
  onSelectPattern: (id: string) => void;
  isLearned: (id: string) => boolean;
}

export function RecipesView({ onSelectPattern, isLearned }: RecipesViewProps) {
  return (
    <div className="space-y-6">
      {/* Editorial Intro Header (flat on canvas) */}
      <header className="space-y-2 pb-5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--accent)' }}>
          <Layers className="w-4 h-4 shrink-0" />
          PATTERN COMBINATION RECIPES ({PATTERN_RECIPES.length})
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          실무 패턴 조합 레시피
        </h1>
        <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          유명한 웹/앱/3D 인터랙션은 단일 기법이 아니라 3~5개의 패턴을 엮어 만듭니다. 각 패턴을 눌러 개별 원리를 확인해 보세요.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:gap-5">
        {PATTERN_RECIPES.map((recipe, idx) => {
          const validIds = recipe.patternIds.filter((pid) => Boolean(PATTERN_MAP[pid]));
          const doneCount = validIds.filter((pid) => isLearned(pid)).length;
          return (
            <article
              key={recipe.id}
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="p-4 sm:p-6 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <div className="text-[11px] sm:text-xs font-mono" style={{ color: 'var(--accent)' }}>
                      RECIPE 0{idx + 1} · {recipe.subtitle}
                    </div>
                    <h2 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                      {recipe.title}
                    </h2>
                  </div>
                  <div
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: doneCount === validIds.length ? 'rgba(52, 211, 153, 0.14)' : 'var(--bg-surface-2)',
                      color: doneCount === validIds.length ? '#34d399' : 'var(--text-secondary)',
                    }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      {doneCount}/{validIds.length}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {recipe.description}
                </p>
              </div>

              {/* Mobile: compact vertical step rows (no dangling arrows, no nested card borders) */}
              <div
                className="sm:hidden border-t divide-y"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
              >
                {validIds.map((pid, i) => {
                  const pattern = PATTERN_MAP[pid];
                  const cat = CATEGORY_MAP[pattern.category];
                  const learned = isLearned(pid);
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onSelectPattern(pid)}
                      className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-[11px] font-mono w-4 shrink-0" style={{ color: 'var(--text-muted)' }}>
                          {i + 1}.
                        </span>
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: cat.accentColor }} />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                            <span className="truncate">{pattern.nameEn}</span>
                            {learned && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                          </div>
                          <div className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                            {pattern.code} · {pattern.nameKo}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                    </button>
                  );
                })}
              </div>

              {/* Desktop: horizontal flow pills inside flat bottom band */}
              <div
                className="hidden sm:flex flex-wrap items-center gap-2 px-6 py-4 border-t"
                style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}
              >
                {validIds.map((pid, i) => {
                  const pattern = PATTERN_MAP[pid];
                  const cat = CATEGORY_MAP[pattern.category];
                  const learned = isLearned(pid);
                  return (
                    <div key={pid} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPattern(pid)}
                        className="px-3 py-1.5 rounded-lg text-left hover:opacity-90 transition-opacity cursor-pointer flex items-center gap-2"
                        style={{ backgroundColor: 'var(--bg-surface)' }}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: cat.accentColor }}
                        />
                        <div>
                          <div className="text-xs font-bold flex items-center gap-1.5 whitespace-nowrap" style={{ color: 'var(--text-primary)' }}>
                            <span>{pattern.nameEn}</span>
                            {learned && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                          </div>
                          <div className="text-[10px] whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                            {pattern.code} · {pattern.nameKo}
                          </div>
                        </div>
                      </button>
                      {i < validIds.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
