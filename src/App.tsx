import { useState, useEffect } from 'react';
import { Header, type ActiveTab } from './components/Header';
import { PatternCatalog } from './components/PatternCatalog';
import { PatternDetail } from './components/PatternDetail';
import { SymptomFinder } from './components/SymptomFinder';
import { RecipesView } from './components/RecipesView';
import { PATTERNS, PATTERN_MAP } from './data/patterns';
import { useStudyProgress } from './hooks/useStudyProgress';
import type { CategoryId, DomainTag } from './types/pattern';

interface RouteState {
  tab: ActiveTab;
  patternId: string | null;
}

function parseHash(): RouteState {
  const hash = window.location.hash;
  const patternMatch = hash.match(/^#\/pattern\/([a-z0-9-]+)$/);
  if (patternMatch && PATTERN_MAP[patternMatch[1]]) {
    return { tab: 'catalog', patternId: patternMatch[1] };
  }
  if (hash === '#/symptoms') {
    return { tab: 'symptoms', patternId: null };
  }
  if (hash === '#/recipes') {
    return { tab: 'recipes', patternId: null };
  }
  return { tab: 'catalog', patternId: null };
}

function buildHash(tab: ActiveTab, patternId: string | null): string {
  if (patternId) return `#/pattern/${patternId}`;
  if (tab === 'symptoms') return '#/symptoms';
  if (tab === 'recipes') return '#/recipes';
  return '#/';
}

export function App() {
  const initialRoute = parseHash();
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialRoute.tab);
  const [selectedPatternId, setSelectedPatternId] = useState<string | null>(initialRoute.patternId);
  const [lastListTab, setLastListTab] = useState<ActiveTab>(initialRoute.tab);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedDomain, setSelectedDomain] = useState<DomainTag | 'all'>('all');
  const { learnedIds, isLearned, toggleLearned } = useStudyProgress();

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setSelectedPatternId(next.patternId);
      if (!next.patternId) {
        setActiveTab(next.tab);
        setLastListTab(next.tab);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (tab: ActiveTab, patternId: string | null) => {
    const targetHash = buildHash(tab, patternId);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setSelectedPatternId(patternId);
    if (!patternId) {
      setActiveTab(tab);
      setLastListTab(tab);
    }
  };

  const openPattern = (id: string) => {
    setLastListTab(activeTab);
    navigate(activeTab, id);
  };

  const closePattern = () => {
    navigate(lastListTab, null);
  };

  const handleSelectTab = (tab: ActiveTab) => {
    navigate(tab, null);
  };

  const activePattern = selectedPatternId ? PATTERN_MAP[selectedPatternId] : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        learnedCount={learnedIds.length}
        totalCount={PATTERNS.length}
        onGoHome={() => handleSelectTab('catalog')}
        isDetailView={Boolean(activePattern)}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-3.5 sm:px-6 py-4 sm:py-8">
        {activePattern ? (
          <PatternDetail
            pattern={activePattern}
            learned={isLearned(activePattern.id)}
            onToggleLearned={toggleLearned}
            onBack={closePattern}
            onSelectPattern={openPattern}
          />
        ) : activeTab === 'symptoms' ? (
          <SymptomFinder onSelectPattern={openPattern} isLearned={isLearned} />
        ) : activeTab === 'recipes' ? (
          <RecipesView onSelectPattern={openPattern} isLearned={isLearned} />
        ) : (
          <PatternCatalog
            search={search}
            onSearchChange={setSearch}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedDomain={selectedDomain}
            onSelectDomain={setSelectedDomain}
            onSelectPattern={openPattern}
            isLearned={isLearned}
            onJumpToSymptoms={() => handleSelectTab('symptoms')}
          />
        )}
      </main>

      <footer
        className="border-t py-6 text-center text-xs"
        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
      >
        MotionDict — Web UI · App · Three.js Spatial Design Pattern Dictionary ({PATTERNS.length} Patterns)
      </footer>
    </div>
  );
}

export default App;
