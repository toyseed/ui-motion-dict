import { Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PATTERN_RECIPES, CATEGORY_MAP } from '../data/categories';
import { PATTERN_MAP } from '../data/patterns';

interface RecipesViewProps {
  onSelectPattern: (id: string) => void;
  isLearned: (id: string) => boolean;
}

export function RecipesView({ onSelectPattern, isLearned }: RecipesViewProps) {
  return (
    <div className="space-y-6">
      <div
        className="rounded-2xl border p-6"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-mono mb-2" style={{ color: 'var(--accent)' }}>
          <Layers className="w-4 h-4" />
          PATTERN COMBINATION RECIPES ({PATTERN_RECIPES.length})
        </div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          실무 패턴 조합 레시피
        </h1>
        <p className="text-sm mt-1.5" style={{ color: 'var(--text-secondary)' }}>
          유명한 웹/앱/3D 인터랙션은 단일 기법이 아니라 3~5개의 패턴을 엮어 만듭니다. 각 패턴을 클릭해 개별 원리를 확인해 보세요.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {PATTERN_RECIPES.map((recipe, idx) => {
          const validIds = recipe.patternIds.filter((pid) => Boolean(PATTERN_MAP[pid]));
          const doneCount = validIds.filter((pid) => isLearned(pid)).length;
          return (
            <article
              key={recipe.id}
              className="rounded-2xl border p-6 space-y-4"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="text-xs font-mono" style={{ color: 'var(--accent)' }}>
                    RECIPE 0{idx + 1} · {recipe.subtitle}
                  </div>
                  <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    {recipe.title}
                  </h2>
                </div>
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono shrink-0"
                  style={{
                    backgroundColor: doneCount === validIds.length ? 'rgba(52, 211, 153, 0.14)' : 'var(--bg-surface-2)',
                    borderColor: doneCount === validIds.length ? 'rgba(52, 211, 153, 0.45)' : 'var(--border-subtle)',
                    color: doneCount === validIds.length ? '#34d399' : 'var(--text-secondary)',
                  }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>
                    {doneCount}/{validIds.length} 학습
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {recipe.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {validIds.map((pid, i) => {
                  const pattern = PATTERN_MAP[pid];
                  const cat = CATEGORY_MAP[pattern.category];
                  const learned = isLearned(pid);
                  return (
                    <div key={pid} className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPattern(pid)}
                        className="px-3.5 py-2 rounded-xl border text-left hover:shadow-md transition-all cursor-pointer flex items-center gap-2"
                        style={{
                          backgroundColor: 'var(--bg-surface-2)',
                          borderColor: learned ? 'rgba(52, 211, 153, 0.4)' : 'var(--border-subtle)',
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: cat.accentColor }}
                        />
                        <div>
                          <div className="text-xs font-bold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                            <span>{pattern.nameEn}</span>
                            {learned && <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />}
                          </div>
                          <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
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
