import { BookOpen, Stethoscope, Layers, Sun, Moon, CheckCircle2 } from 'lucide-react';
import { useColorScheme } from '../hooks/useColorScheme';

export type ActiveTab = 'catalog' | 'symptoms' | 'recipes';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  learnedCount: number;
  totalCount: number;
  onGoHome: () => void;
  isDetailView?: boolean;
}

export function Header({
  activeTab,
  onSelectTab,
  learnedCount,
  totalCount,
  onGoHome,
  isDetailView = false,
}: HeaderProps) {
  const { resolved, toggle } = useColorScheme();

  const navItems: Array<{ id: ActiveTab; label: string; icon: typeof BookOpen }> = [
    { id: 'catalog', label: '패턴 사전', icon: BookOpen },
    { id: 'symptoms', label: '증상으로 찾기', icon: Stethoscope },
    { id: 'recipes', label: '조합 레시피', icon: Layers },
  ];

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 86%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
        {/* Top Row: Brand + Desktop Nav + Controls */}
        <div className="h-12 md:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 sm:gap-2.5 text-left cursor-pointer shrink-0 min-w-0"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-sky-400 via-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-mono text-[11px] sm:text-xs font-bold shadow-sm shrink-0">
              MD
            </div>
            <div className="leading-tight truncate">
              <div className="text-sm font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                MotionDict
              </div>
              <div className="hidden sm:block text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                모션 · 공간 패턴 사전
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-1 p-1 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
              title="학습 완료한 패턴 수"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>
                {learnedCount}/{totalCount}
              </span>
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-label={resolved === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
              className="p-2 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {resolved === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row (hidden in detail view to maximize playground space) */}
        {!isDetailView && (
          <nav
            aria-label="모바일 주요 메뉴"
            className="md:hidden grid grid-cols-3 gap-1 p-1 mb-2 rounded-xl border"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className="px-2 py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer min-w-0"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
