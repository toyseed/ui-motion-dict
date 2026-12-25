export type CategoryId =
  | 'timing-physics'
  | 'transitions-continuity'
  | 'micro-interactions'
  | 'scroll-rhythm'
  | 'spatial-3d';

export type DomainTag = 'Web UI' | 'App' | 'Scroll' | '3D · Three.js';

export type TimingPhase =
  | '진입 (Enter)'
  | '상호작용 (Interact)'
  | '전환 (Transition)'
  | '스크롤 (Scroll)'
  | '이탈 (Exit)'
  | '상시 (Ambient)';

export type Difficulty = '기초' | '중급' | '심화';

export type DemoMode = 'replay' | 'interactive' | 'scrub' | '3d';

export interface DemoParamDef {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
}

export interface ReviewExample {
  symptom: string;
  script: string;
  context: string;
}

export interface TechKeywordGroup {
  stack: string;
  keywords: string[];
}

export interface MotionPattern {
  id: string;
  code: string;
  nameEn: string;
  nameKo: string;
  aliases: string[];
  category: CategoryId;
  domains: DomainTag[];
  phases: TimingPhase[];
  difficulty: Difficulty;
  demoMode?: DemoMode;
  intent: string;
  principle: string;
  beforeSummary: string;
  afterSummary: string;
  reviews: ReviewExample[];
  antiPatterns: string[];
  relatedIds: string[];
  techKeywords: TechKeywordGroup[];
  codeSnippet: {
    lang: string;
    title: string;
    code: string;
    renderCode?: (params: Record<string, number>) => string;
  };
  params: DemoParamDef[];
  symptomIds: string[];
}

export interface CategoryMeta {
  id: CategoryId;
  codePrefix: string;
  nameKo: string;
  nameEn: string;
  tagline: string;
  accentColor: string;
}

export interface SymptomItem {
  id: string;
  label: string;
  quote: string;
  description: string;
  recommendedIds: string[];
}

export interface PatternRecipe {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  patternIds: string[];
}
