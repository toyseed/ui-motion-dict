import type { CategoryMeta, PatternRecipe } from '../types/pattern';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'timing-physics',
    codePrefix: 'TP',
    nameKo: '타이밍 & 물리',
    nameEn: 'Timing & Physics',
    tagline: '움직임이 기계적이거나 딱딱하게 느껴질 때',
    accentColor: '#38bdf8',
  },
  {
    id: 'transitions-continuity',
    codePrefix: 'TR',
    nameKo: '전환 & 연속성',
    nameEn: 'Transitions & Continuity',
    tagline: '화면이 바뀔 때 맥락과 시선 흐름이 뚝 끊길 때',
    accentColor: '#a78bfa',
  },
  {
    id: 'micro-interactions',
    codePrefix: 'MI',
    nameKo: '마이크로 인터랙션',
    nameEn: 'Micro-interactions',
    tagline: '클릭·호버에 손맛이나 즉각적인 반응이 부족할 때',
    accentColor: '#34d399',
  },
  {
    id: 'scroll-rhythm',
    codePrefix: 'SR',
    nameKo: '스크롤 & 리듬',
    nameEn: 'Scroll & Narrative Pacing',
    tagline: '긴 페이지가 지루하거나 서사와 완급이 안 보일 때',
    accentColor: '#fbbf24',
  },
  {
    id: 'spatial-3d',
    codePrefix: 'SP',
    nameKo: '3D · 카메라 · 공간',
    nameEn: '3D, Camera & Spatial',
    tagline: '평면적인 UI에 입체감·깊이·시네마틱 연출이 필요할 때',
    accentColor: '#f472b6',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryMeta['id'], CategoryMeta>;

export const PATTERN_RECIPES: PatternRecipe[] = [
  {
    id: 'product-hero',
    title: '프리미엄 제품 랜딩 (Apple 스타일)',
    subtitle: '스크롤 서사 + 3D 카메라 + 타이포 리빌',
    description:
      '제품을 화면 중앙에 고정한 채 스크롤 진행률에 맞춰 카메라 각도와 조명을 바꾸고, 핵심 카피를 마스크로 순차 노출합니다.',
    patternIds: [
      'sticky-pinning',
      'scroll-linked-progress',
      'camera-spline-dolly',
      'mask-clip-reveal',
      'rim-light-specular',
    ],
  },
  {
    id: 'tactile-app-ui',
    title: '쫀득한 모바일/웹 앱 인터랙션',
    subtitle: '스프링 물리 + 제스처 탄성 + 맥락 유지 전환',
    description:
      '리스트 카드를 누르는 순간 압축 피드백을 주고, 상세 화면으로 모핑되며 관성 감속과 러버밴딩으로 네이티브 앱 같은 손맛을 만듭니다.',
    patternIds: [
      'squish-press-feedback',
      'shared-element-morph',
      'spring-physics',
      'inertia-momentum-decay',
      'rubber-banding',
    ],
  },
  {
    id: 'saas-dashboard-feedback',
    title: '반응성 좋은 SaaS 대시보드 & 폼 UX',
    subtitle: '인디케이터 연속성 + 아코디언 + 즉각 상태 피드백',
    description:
      '탭 전환과 아코디언이 튀지 않게 이어지고, 저장 버튼의 상태 모핑과 오류 흔들림으로 사용자가 상태를 즉시 인지하게 합니다.',
    patternIds: [
      'shared-indicator-pill',
      'dynamic-height-accordion',
      'morphing-state-button',
      'error-shake-nudge',
      'shimmer-optimistic',
    ],
  },
  {
    id: 'editorial-storytelling',
    title: '에디토리얼 · 크리에이티브 포트폴리오',
    subtitle: '타이포 리빌 + 가로 스크롤 + 속도 왜곡',
    description:
      '강한 타이포그래피 진입 뒤에 세로 스크롤을 가로 갤러리로 전환하고, 스크롤 속도에 반응하는 왜곡과 마그네틱 CTA로 개성을 더합니다.',
    patternIds: [
      'mask-clip-reveal',
      'kinetic-typography',
      'horizontal-scroll-track',
      'velocity-skew-stretch',
      'magnetic-pull',
    ],
  },
  {
    id: 'interactive-3d-product-viewer',
    title: '인터랙티브 3D 제품 뷰어 & 스펙 투어',
    subtitle: '핫스팟 포커싱 + 림 라이트 + 시점 반응',
    description:
      '사용자가 제품 부위별 핫스팟을 클릭하면 카메라가 부드럽게 프레이밍하고, 마우스 패럴랙스와 윤곽 조명으로 재질감을 극대화합니다.',
    patternIds: [
      'orbit-hotspot-framing',
      'rim-light-specular',
      'mouse-parallax-rig',
      'focus-dimming',
      'directional-continuity',
    ],
  },
  {
    id: 'interactive-3d-showcase',
    title: '몰입형 3D 웹 쇼케이스 (Three.js)',
    subtitle: '파티클 공간 + 대기 원근 + 셰이더 전환',
    description:
      '포인터에 반응하는 공간 파티클과 원경 안개로 깊이감을 만들고, 장면 전환 시 셰이더 왜곡과 완급 조절로 시네마틱하게 이어줍니다.',
    patternIds: [
      'particle-flow-field',
      'depth-of-field-fog',
      'rim-light-specular',
      'shader-distortion',
      'speed-ramping',
    ],
  },
];
