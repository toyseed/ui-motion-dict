import type { MotionPattern } from '../types/pattern';

const EASING_CURVE_MAP: Record<number, string> = {
  1: '0.25, 1, 0.5, 1',
  2: '0.22, 1, 0.36, 1',
  3: '0.16, 1, 0.3, 1',
};

export const CORE_PATTERNS: MotionPattern[] = [
  // =========================================================================
  // 1. TIMING & PHYSICS (TP-01 ~ TP-07)
  // =========================================================================
  {
    id: 'easing-curve',
    code: 'TP-01',
    nameEn: 'Easing Curve',
    nameKo: '가속도 곡선',
    aliases: ['Cubic Bezier', 'Timing Function', 'Ease-Out / Ease-In'],
    category: 'timing-physics',
    domains: ['Web UI', 'App'],
    phases: ['진입 (Enter)', '전환 (Transition)', '이탈 (Exit)'],
    difficulty: '기초',
    demoMode: 'replay',
    intent: '등속(Linear) 이동의 기계적인 느낌을 없애고, 물리적 무게와 의도에 맞는 가속·감속 리듬을 부여합니다.',
    principle:
      '현실 세계의 물체는 즉시 최고 속도에 도달하거나 갑자기 멈추지 않습니다. 화면에 새로 들어오는 요소는 빠르게 반응하고 부드럽게 안착하는 Ease-Out, 화면 밖으로 사라지는 요소는 가속하며 빠지는 Ease-In, 화면 내 위치 이동은 Ease-In-Out을 쓰는 것이 인지적으로 가장 자연스럽습니다.',
    beforeSummary: 'Linear(등속)로 움직여 시작과 끝이 로봇처럼 뚝 끊기며 둔해 보입니다.',
    afterSummary: 'Ease-Out Expo 계열 커브로 즉각 반응하고 부드럽게 안착하여 경쾌하고 고급스럽습니다.',
    reviews: [
      {
        context: '드로어 / 토스트 등장 리뷰',
        symptom: '알림창이 내려올 때 왠지 싸 보이고 둔하게 느껴져요.',
        script:
          '지금 linear에 가까운 커브라 그렇습니다. 진입(Enter) 구간이니 cubic-bezier(0.16, 1, 0.3, 1) 같은 강한 Ease-Out을 280ms로 적용해 보죠.',
      },
      {
        context: '모달 닫힘 리뷰',
        symptom: '창을 닫을 때 질질 끌리는 느낌이 있어요.',
        script:
          '이탈(Exit) 구간은 진입보다 20~30% 짧게, Ease-In 커브로 빠르게 화면 밖으로 밀어내는 게 답답하지 않습니다.',
      },
    ],
    antiPatterns: [
      'UI 진입(Enter) 애니메이션에 Ease-In을 쓰면 시작이 느려 인터페이스가 버벅거리는 것처럼 느껴집니다.',
      '500ms 이상의 긴 Easing을 잦은 UI 조작(드롭다운, 툴팁)에 쓰면 사용자가 기다려야 합니다.',
    ],
    relatedIds: ['spring-physics', 'overshoot-settle', 'speed-ramping'],
    techKeywords: [
      { stack: 'CSS', keywords: ['cubic-bezier()', 'linear()', 'transition-timing-function'] },
      { stack: 'Motion / JS', keywords: ['ease: [0.16, 1, 0.3, 1]', 'GSAP power3.out'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: '실무에서 가장 많이 쓰는 UI 진입/이탈 커브',
      code: `.panel-enter {
  transition: transform 550ms cubic-bezier(0.16, 1, 0.3, 1),
              opacity 220ms ease-out;
}
.panel-exit {
  transition: transform 385ms cubic-bezier(0.7, 0, 0.84, 0);
}`,
      renderCode: (p) => {
        const dur = Math.round(p.duration ?? 550);
        const exitDur = Math.round(dur * 0.7);
        const curve = EASING_CURVE_MAP[p.curveStrength ?? 3] ?? EASING_CURVE_MAP[3];
        return `.panel-enter {
  transition: transform ${dur}ms cubic-bezier(${curve}),
              opacity ${Math.min(dur, 240)}ms ease-out;
}
.panel-exit {
  transition: transform ${exitDur}ms cubic-bezier(0.7, 0, 0.84, 0);
}`;
      },
    },
    params: [
      { key: 'duration', label: '재생 시간', min: 150, max: 1200, step: 50, defaultValue: 550, unit: 'ms' },
      { key: 'curveStrength', label: '감속 강도 (Expo)', min: 1, max: 3, step: 1, defaultValue: 3, unit: '단계' },
    ],
    symptomIds: ['robotic-motion'],
  },
  {
    id: 'spring-physics',
    code: 'TP-02',
    nameEn: 'Spring Physics',
    nameKo: '스프링 물리',
    aliases: ['Damped Harmonic Motion', 'Interruptible Motion', '물리 기반 모션'],
    category: 'timing-physics',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)', '전환 (Transition)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '고정된 시간(ms) 대신 장력(Stiffness)과 감쇠(Damping)로 움직여, 도중에 취소·방향 전환을 해도 자연스러운 관성을 유지합니다.',
    principle:
      '시간 기반 커브(Bezier)는 애니메이션 도중 사용자가 다시 클릭하거나 드래그를 놓을 때 속도가 0으로 초기화되어 튑니다. 스프링 물리는 현재 속도(Velocity)를 그대로 계승하므로 iOS/모던 앱 특유의 매끄럽고 중단 가능한(Interruptible) 반응성을 만듭니다.',
    beforeSummary: '연속으로 토글하거나 드래그를 놓을 때 기존 속도가 무시되어 움직임이 딱딱하게 꺾입니다.',
    afterSummary: '장력과 마찰력에 따라 자연스럽게 가속·안착하며, 중간에 목표를 바꿔도 매끄럽게 방향을 틉니다.',
    reviews: [
      {
        context: '바텀시트 / 드래그 카드 리뷰',
        symptom: '시트를 쓸어올리다 놓았을 때 제자리로 돌아가는 느낌이 어색해요.',
        script:
          '고정 duration 대신 Spring Physics를 적용해서 손가락의 release velocity를 넘겨주죠. stiffness 360, damping 30 근처로 맞추면 쫀득합니다.',
      },
    ],
    antiPatterns: [
      'damping을 너무 낮게 잡으면 UI가 젤리처럼 계속 출렁거려 신뢰감이 떨어집니다(비즈니스 UI는 보통 임계 감쇠 근처를 사용).',
      '단순 페이드(opacity)나 색상 전환에는 스프링보다 짧은 Easing이 더 깔끔합니다.',
    ],
    relatedIds: ['easing-curve', 'inertia-momentum-decay', 'rubber-banding', 'squish-press-feedback'],
    techKeywords: [
      { stack: 'Motion', keywords: ['type: "spring"', 'stiffness', 'damping', 'mass', 'bounce'] },
      { stack: 'CSS / iOS', keywords: ['CSS linear() spring approximation', 'CASpringAnimation'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Motion 스프링 파라미터 설정',
      code: `<motion.div
  animate={{ x: active ? 180 : 0 }}
  transition={{ type: 'spring', stiffness: 340, damping: 20, mass: 1 }}
/>`,
      renderCode: (p) => `<motion.div
  animate={{ x: active ? 180 : 0 }}
  transition={{
    type: 'spring',
    stiffness: ${Math.round(p.stiffness ?? 340)},
    damping: ${Math.round(p.damping ?? 20)},
    mass: 1,
  }}
/>`,
    },
    params: [
      { key: 'stiffness', label: '장력 (Stiffness)', min: 100, max: 600, step: 20, defaultValue: 340 },
      { key: 'damping', label: '감쇠 (Damping)', min: 8, max: 45, step: 2, defaultValue: 20 },
    ],
    symptomIds: ['robotic-motion', 'stiff-gesture-scroll'],
  },
  {
    id: 'anticipation',
    code: 'TP-03',
    nameEn: 'Anticipation',
    nameKo: '예비 동작',
    aliases: ['Wind-up', '디즈니 12원칙 예비동작', '준비 탄성'],
    category: 'timing-physics',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)', '전환 (Transition)'],
    difficulty: '중급',
    demoMode: 'replay',
    intent: '본 동작 직전에 반대 방향으로 살짝 힘을 모으는 준비 움직임을 넣어, 다음 액션에 대한 기대감과 물리적 에너지를 전달합니다.',
    principle:
      '사람이 점프하기 전에 무릎을 굽히듯, 요소가 발사되거나 확장되기 직전 50~100ms 동안 살짝 뒤로 물러나거나 압축되면 뇌가 다음 동작의 방향과 무게를 즉각 예측합니다.',
    beforeSummary: '버튼 클릭 시 아이콘이나 카드가 아무 예고 없이 바로 튀어나가 다소 가볍고 기계적입니다.',
    afterSummary: '출발 직전 살짝 뒤로 당겼다(Wind-up) 튕겨 나가며 에너지와 주목도가 확 살아납니다.',
    reviews: [
      {
        context: '전송(Send) / 즐겨찾기 액션 리뷰',
        symptom: '전송 완료 액션이 너무 밋밋해서 보낸 느낌이 안 나요.',
        script:
          '종이비행기가 바로 날아가지 말고, 출발 전 80ms 정도 살짝 뒤로 당기는 Anticipation을 준 뒤 가속해서 날아가게 하면 훨씬 생동감 있습니다.',
      },
    ],
    antiPatterns: [
      '예비 동작이 120ms를 넘기면 반응 지연(Lag)처럼 느껴집니다.',
      '빈번하게 누르는 데이터 입력 UI나 목록 탐색에는 피로도를 높이므로 핵심 CTA나 축하 액션에만 절제해서 사용합니다.',
    ],
    relatedIds: ['overshoot-settle', 'squish-press-feedback', 'follow-through'],
    techKeywords: [
      { stack: 'CSS', keywords: ['cubic-bezier(0.68, -0.55, 0.27, 1.55)', '@keyframes wind-up'] },
      { stack: 'Motion / GSAP', keywords: ['keyframes array', 'back.in', 'timeline sequence'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '키프레임 배열로 예비 동작 구현',
      code: `<motion.div
  animate={{ x: [0, -18, 170], scaleX: [1, 0.88, 1.06, 1] }}
  transition={{ duration: 0.65, times: [0, 0.28, 1], ease: ['easeOut', 'easeIn'] }}
/>`,
      renderCode: (p) => `<motion.div
  animate={{
    x: [0, -${Math.round(p.pullback ?? 18)}, 170],
    scaleX: [1, 0.86, 1.1, 1],
  }}
  transition={{
    duration: ${((p.duration ?? 650) / 1000).toFixed(2)},
    times: [0, 0.28, 1],
    ease: ['easeOut', 'easeIn'],
  }}
/>`,
    },
    params: [
      { key: 'pullback', label: '뒤로 당김 폭', min: 6, max: 36, step: 2, defaultValue: 18, unit: 'px' },
      { key: 'duration', label: '전체 시간', min: 350, max: 1000, step: 50, defaultValue: 650, unit: 'ms' },
    ],
    symptomIds: ['robotic-motion', 'flat-interaction'],
  },
  {
    id: 'overshoot-settle',
    code: 'TP-04',
    nameEn: 'Overshoot & Settle',
    nameKo: '오버슈트와 안착',
    aliases: ['Bounce Settle', 'Elastic Landing', '탄성 안착'],
    category: 'timing-physics',
    domains: ['Web UI', 'App'],
    phases: ['진입 (Enter)', '상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'replay',
    intent: '요소가 목표 지점을 아주 살짝 지나쳤다가(3~8%) 되돌아와 안착하게 해 활기차고 친근한 탄성을 부여합니다.',
    principle:
      '관성이 있는 물체는 정지 직전 미세하게 목표를 넘어섭니다. 팝오버·배지·성공 체크 아이콘에 소량의 오버슈트를 넣으면 차가운 소프트웨어가 살아 있는 오브젝트처럼 느껴집니다.',
    beforeSummary: '목표 크기에 딱 맞춰 멈춰서 정갈하지만 다소 경직되어 보입니다.',
    afterSummary: '목표를 살짝 넘었다가 부드럽게 안착(Settle)하며 기분 좋은 탄력이 느껴집니다.',
    reviews: [
      {
        context: '배지 / 성공 모달 팝인 리뷰',
        symptom: '결제 완료 체크 아이콘이 뜰 때 감동이 없고 밋밋해요.',
        script:
          '단순 페이드 대신 스케일 0.6에서 1.08까지 살짝 넘겼다 1.0으로 안착하는 Overshoot & Settle을 주면 완료 피드백이 확 살아납니다.',
      },
    ],
    antiPatterns: [
      '2회 이상 왕복 진동하면 장난감처럼 보이고 텍스트 가독성이 흔들립니다. 1회 미세 오버슈트 후 즉시 안착이 정석입니다.',
    ],
    relatedIds: ['spring-physics', 'anticipation', 'morphing-state-button'],
    techKeywords: [
      { stack: 'CSS', keywords: ['cubic-bezier(0.34, 1.56, 0.64, 1)', 'back.out(1.7)'] },
      { stack: 'Motion', keywords: ['type: "spring"', 'bounce: 0.35'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: 'Back-Out 커브를 활용한 탄성 안착',
      code: `.badge-pop {
  transition: transform 480ms cubic-bezier(0.34, 1.55, 0.64, 1);
}`,
      renderCode: (p) => `.badge-pop {
  transition: transform ${Math.round(p.duration ?? 480)}ms cubic-bezier(0.34, ${(p.overshoot ?? 1.55).toFixed(2)}, 0.64, 1);
}`,
    },
    params: [
      { key: 'overshoot', label: '오버슈트 탄성', min: 1.05, max: 1.9, step: 0.05, defaultValue: 1.55 },
      { key: 'duration', label: '안착 시간', min: 250, max: 900, step: 50, defaultValue: 480, unit: 'ms' },
    ],
    symptomIds: ['robotic-motion', 'invisible-state-error'],
  },
  {
    id: 'stagger-choreography',
    code: 'TP-05',
    nameEn: 'Stagger / Choreography',
    nameKo: '시차 등장과 안무',
    aliases: ['Cascading Entrance', 'Sequential Reveal', '스태거'],
    category: 'timing-physics',
    domains: ['Web UI', 'App', 'Scroll'],
    phases: ['진입 (Enter)', '스크롤 (Scroll)'],
    difficulty: '기초',
    demoMode: 'replay',
    intent: '여러 요소를 동시에 띄우지 않고 짧은 시차(30~70ms)로 순차 등장시켜 시선 흐름과 정보 계층을 자연스럽게 안내합니다.',
    principle:
      '대시보드 카드나 리스트가 한꺼번에 나타나면 눈이 어디부터 읽어야 할지 모릅니다. 짧은 지연을 계단식으로 배치하면 전체가 하나의 유기적인 물결(Wave)처럼 보이며 로딩 체감 속도도 빨라집니다.',
    beforeSummary: '카드 6개가 동시에 퍽 나타나 시선이 분산되고 정적인 덩어리처럼 보입니다.',
    afterSummary: '짧은 시차로 물결치듯 순차 진입해 읽는 순서가 자연스럽게 안내됩니다.',
    reviews: [
      {
        context: '카드 그리드 / 메뉴 목록 리뷰',
        symptom: '페이지 진입 시 카드들이 한꺼번에 떠서 산만하고 밋밋해요.',
        script:
          '각 카드에 45ms 간격의 Stagger를 걸고 Y축 14px 상승 + 페이드를 조합하면 시선이 자연스럽게 위에서 아래로 흐릅니다.',
      },
    ],
    antiPatterns: [
      '아이템이 15개 이상일 때 고정 60ms를 주면 마지막 항목이 1초 뒤에 나타나 답답합니다. 전체 시차 합계가 350~500ms를 넘지 않게 상한을 두세요.',
    ],
    relatedIds: ['mask-clip-reveal', 'easing-curve', 'kinetic-typography'],
    techKeywords: [
      { stack: 'Motion', keywords: ['staggerChildren', 'delayChildren', 'variants'] },
      { stack: 'CSS', keywords: ['transition-delay: calc(var(--i) * 45ms)', 'sibling-index()'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Motion Variants를 이용한 시차 등장',
      code: `const container = {
  show: { transition: { staggerChildren: 0.055 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { ease: [0.16, 1, 0.3, 1] } },
};`,
      renderCode: (p) => `const container = {
  show: { transition: { staggerChildren: ${((p.delay ?? 55) / 1000).toFixed(3)} } },
};
const item = {
  hidden: { opacity: 0, y: ${Math.round(p.distance ?? 18)} },
  show: { opacity: 1, y: 0, transition: { ease: [0.16, 1, 0.3, 1] } },
};`,
    },
    params: [
      { key: 'delay', label: '항목 간 시차', min: 15, max: 140, step: 5, defaultValue: 55, unit: 'ms' },
      { key: 'distance', label: '이동 거리 (Y)', min: 4, max: 40, step: 2, defaultValue: 18, unit: 'px' },
    ],
    symptomIds: ['cluttered-entrance'],
  },
  {
    id: 'inertia-momentum-decay',
    code: 'TP-06',
    nameEn: 'Inertia & Momentum Decay',
    nameKo: '관성 감속 · 모멘텀',
    aliases: ['Momentum Scroll', 'Flick Decay', '관성 미끄러짐'],
    category: 'timing-physics',
    domains: ['App', 'Web UI'],
    phases: ['상호작용 (Interact)', '스크롤 (Scroll)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '드래그나 스와이프를 놓는 순간(Release)의 초기 속도를 그대로 이어받아, 마찰 계수에 따라 서서히 미끄러지다 정지하는 물리 감각을 만듭니다.',
    principle:
      '현실의 원반이나 바퀴는 손을 떼는 즉시 멈추지 않습니다. 목표 지점이 정해진 Spring과 달리 Inertia(Decay)는 초기 속도(velocity)와 마찰력(power / timeConstant)만으로 최종 안착 지점을 자연스럽게 결정합니다.',
    beforeSummary: '드래그를 놓자마자 그 자리에서 뚝 멈춰서 뻑뻑하고 저항이 심한 UI처럼 느껴집니다.',
    afterSummary: '밀어낸 속도를 계승해 부드럽게 미끄러지다 감속 안착해 네이티브 앱 같은 유려함을 줍니다.',
    reviews: [
      {
        context: '가로 캐러셀 / 지도 팬(Pan) 리뷰',
        symptom: '카드를 휙 넘겼는데 손가락을 떼는 순간 뚝 끊겨서 답답해요.',
        script:
          'release 시점의 속도를 넘겨주는 Inertia Decay 물리를 적용해 보죠. timeConstant 300ms 내외에 경계선 바운스를 걸면 훨씬 자연스럽습니다.',
      },
    ],
    antiPatterns: [
      '마찰을 너무 약하게(friction 0.99 이상) 잡으면 사용자가 원하는 지점에서 멈추지 못하고 계속 흘러가 조작이 어렵습니다.',
      '목록 끝 경계(Boundary)를 넘었을 때는 즉시 정지시키지 말고 스프링으로 부드럽게 되돌려야 합니다.',
    ],
    relatedIds: ['spring-physics', 'rubber-banding', 'horizontal-scroll-track'],
    techKeywords: [
      { stack: 'Motion', keywords: ['type: "inertia"', 'power', 'timeConstant', 'bounceStiffness'] },
      { stack: 'Physics / iOS', keywords: ['exponential decay', 'UIScrollView.DecelerationRate'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Motion inertia 물리 설정',
      code: `<motion.div
  drag="x"
  dragConstraints={{ left: -240, right: 0 }}
  dragTransition={{ power: 0.4, timeConstant: 320, bounceStiffness: 300 }}
/>`,
      renderCode: (p) => {
        const friction = p.friction ?? 0.94;
        const timeConstant = Math.round(140 + (friction - 0.88) * 3200);
        const power = (p.power ?? 1.2) * 0.35;
        return `<motion.div
  drag="x"
  dragConstraints={{ left: -240, right: 0 }}
  dragTransition={{
    power: ${power.toFixed(2)},
    timeConstant: ${timeConstant},
    bounceStiffness: 320,
    bounceDamping: 26,
  }}
/>`;
      },
    },
    params: [
      { key: 'friction', label: '미끄러짐 유지 (마찰)', min: 0.88, max: 0.97, step: 0.01, defaultValue: 0.94 },
      { key: 'power', label: '플릭 관성 배율', min: 0.5, max: 2.0, step: 0.1, defaultValue: 1.2, unit: 'x' },
    ],
    symptomIds: ['stiff-gesture-scroll', 'robotic-motion'],
  },
  {
    id: 'rubber-banding',
    code: 'TP-07',
    nameEn: 'Rubber-Banding & Resistance',
    nameKo: '러버밴딩 · 저항 탄성',
    aliases: ['Overscroll Elasticity', 'Pull Resistance', '경계 탄성'],
    category: 'timing-physics',
    domains: ['App', 'Web UI'],
    phases: ['상호작용 (Interact)', '스크롤 (Scroll)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '스크롤이나 드래그가 한계 지점을 넘었을 때 딱딱하게 막지 않고, 당길수록 저항이 커지는 고무줄 탄성을 준 뒤 놓으면 부드럽게 복원합니다.',
    principle:
      'iOS 스크롤 바운스처럼 한계를 넘은 입력량에 비선형 감쇠 공식(d * c / (d + c))을 적용하면, 사용자는 "여기가 끝이다"라는 물리적 경계를 불쾌감 없이 직관적으로 체감합니다.',
    beforeSummary: '경계선에 닿으면 입력이 완전히 무시되어 벽에 부딪힌 듯 뻣뻣하게 멈춥니다.',
    afterSummary: '당길수록 점점 묵직한 저항이 걸리며 늘어나고, 손을 놓으면 스프링으로 깔끔하게 복귀합니다.',
    reviews: [
      {
        context: '바텀시트 / 당겨서 새로고침 리뷰',
        symptom: '시트를 최대 높이 이상으로 끌어올릴 때 그냥 뚝 막혀서 네이티브 느낌이 안 나요.',
        script:
          '최대치 초과 구간에 0.3 내외의 Rubber-Banding 저항을 걸고, release 시 spring으로 원위치시키면 훨씬 완성도 있는 터치감이 됩니다.',
      },
    ],
    antiPatterns: [
      '저항 계수가 너무 크면(0.8 이상) 실제 스크롤 가능한 영역이 더 있는 것처럼 오해할 수 있습니다. 최대 40~80px 내외로 수렴하도록 제한하세요.',
    ],
    relatedIds: ['spring-physics', 'inertia-momentum-decay', 'squish-press-feedback'],
    techKeywords: [
      { stack: 'Motion', keywords: ['dragElastic={0.3}', 'dragConstraints', 'rubberBand formula'] },
      { stack: 'CSS / Native', keywords: ['overscroll-behavior', 'd * c / (d + c)'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '비선형 러버밴딩 저항 공식 + 스프링 복원',
      code: `function rubberBand(offset: number, limit = 90, resistance = 0.3) {
  const abs = Math.abs(offset);
  const damped = (abs * resistance * limit) / (abs * resistance + limit);
  return Math.sign(offset) * damped;
}`,
      renderCode: (p) => `function rubberBand(offset: number, limit = 90) {
  const resistance = ${(p.resistance ?? 0.3).toFixed(2)};
  const abs = Math.abs(offset);
  const damped = (abs * resistance * limit) / (abs * resistance + limit);
  return Math.sign(offset) * damped;
}
// Release: transition={{ type: 'spring', stiffness: ${Math.round(p.stiffness ?? 340)}, damping: 28 }}`,
    },
    params: [
      { key: 'resistance', label: '당김 허용 탄성', min: 0.15, max: 0.6, step: 0.05, defaultValue: 0.3 },
      { key: 'stiffness', label: '복원 스프링 장력', min: 180, max: 520, step: 20, defaultValue: 340 },
    ],
    symptomIds: ['stiff-gesture-scroll'],
  },

  // =========================================================================
  // 2. TRANSITIONS & CONTINUITY (TR-01 ~ TR-07)
  // =========================================================================
  {
    id: 'shared-element-morph',
    code: 'TR-01',
    nameEn: 'Shared Element Morph',
    nameKo: '공유 요소 변형',
    aliases: ['Hero Transition', 'FLIP Animation', 'View Transition Morph'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App'],
    phases: ['전환 (Transition)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '이전 화면과 다음 화면에 공통으로 존재하는 요소(썸네일, 탭 밑줄, 카드)의 위치와 크기를 연속적으로 보간해 공간 맥락을 유지합니다.',
    principle:
      '화면이 전환될 때 공통된 시각적 닻(Anchor)이 그대로 형태를 바꾸면, 사용자는 "다른 페이지로 튕겼다"가 아니라 "내가 누른 항목 안으로 들어왔다"고 직관적으로 이해합니다.',
    beforeSummary: '카드를 클릭하면 화면이 즉시 교체되어 방금 선택한 항목과의 연결고리가 끊깁니다.',
    afterSummary: '선택한 카드가 그대로 확장·이동하며 상세 뷰로 이어져 공간 연속성이 유지됩니다.',
    reviews: [
      {
        context: '리스트 → 상세 페이지 전환 리뷰',
        symptom: '카드를 눌렀을 때 상세 화면으로 넘어가는 느낌이 너무 뚝 끊겨요.',
        script:
          '썸네일과 제목에 Shared Element Morph(View Transitions API 또는 layoutId)를 걸어서 카드가 상세 헤더로 자연스럽게 확장되게 이어주죠.',
      },
    ],
    antiPatterns: [
      '공유 요소의 비율(Aspect Ratio)이 급격히 달라지면 텍스트나 이미지가 찌그러져 보입니다. 크로스페이드를 함께 섞어주세요.',
    ],
    relatedIds: ['shared-indicator-pill', 'container-transform', 'directional-continuity'],
    techKeywords: [
      { stack: 'Web Platform', keywords: ['document.startViewTransition()', 'view-transition-name'] },
      { stack: 'Motion / JS', keywords: ['layoutId', 'FLIP technique', 'LayoutGroup'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Motion layoutId로 공유 요소 모핑',
      code: `{selected ? (
  <motion.div layoutId="card-shell" transition={{ duration: 0.38 }} className="detail-card" />
) : (
  <motion.div layoutId="card-shell" transition={{ duration: 0.38 }} className="grid-card" />
)}`,
      renderCode: (p) => {
        const sec = ((p.duration ?? 380) / 1000).toFixed(2);
        return `{selected ? (
  <motion.div
    layoutId="card-shell"
    transition={{ duration: ${sec}, ease: [0.16, 1, 0.3, 1] }}
    className="detail-card"
  />
) : (
  <motion.div
    layoutId="card-shell"
    transition={{ duration: ${sec}, ease: [0.16, 1, 0.3, 1] }}
    className="grid-card"
  />
)}`;
      },
    },
    params: [
      { key: 'duration', label: '변형 속도', min: 180, max: 800, step: 40, defaultValue: 380, unit: 'ms' },
    ],
    symptomIds: ['abrupt-transition'],
  },
  {
    id: 'mask-clip-reveal',
    code: 'TR-02',
    nameEn: 'Mask & Clip-Path Reveal',
    nameKo: '마스크 리빌',
    aliases: ['Wipe Reveal', 'Curtain Reveal', 'Text Mask Slide'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'Scroll'],
    phases: ['진입 (Enter)', '전환 (Transition)', '스크롤 (Scroll)'],
    difficulty: '기초',
    demoMode: 'replay',
    intent: '단순 투명도(Opacity) 페이드 대신, 보이지 않는 경계선(Clip/Mask) 너머로 요소가 미끄러져 나오게 해 에디토리얼한 긴장감과 세련미를 만듭니다.',
    principle:
      'Opacity 페이드는 흐릿한 중간 상태를 거쳐 다소 평범해 보입니다. clip-path나 overflow: hidden 마스크를 쓰면 선명한 대비를 유지하면서 커튼이 걷히듯 시선을 정확히 집중시킵니다.',
    beforeSummary: '그냥 희미해졌다 나타나는 흔한 Fade-in이라 인상적이지 않습니다.',
    afterSummary: '보이지 않는 슬릿에서 타이포와 이미지가 칼같이 절제되며 드러나 프리미엄 인상을 줍니다.',
    reviews: [
      {
        context: '히어로 타이틀 / 섹션 이미지 리뷰',
        symptom: '메인 헤드라인이 그냥 페이드인 되니까 에이전시 사이트 같은 세련미가 부족해요.',
        script:
          '각 줄을 overflow: hidden 컨테이너로 감싸고 아래에서 위로 밀려 올라오는 Mask Reveal + Ease-Out Expo를 적용해 봅시다.',
      },
    ],
    antiPatterns: [
      'descender(g, y, p 등)나 한글 받침이 overflow: hidden 경계에 잘리지 않도록 약간의 padding-bottom 여유를 두어야 합니다.',
      '포커스 가능한 요소에 clip-path를 직접 걸면 focus outline이 잘리므로 부모 컨테이너에서 포커스 링을 처리하세요.',
    ],
    relatedIds: ['kinetic-typography', 'stagger-choreography', 'easing-curve'],
    techKeywords: [
      { stack: 'CSS', keywords: ['clip-path: inset()', 'overflow: clip', 'mask-image'] },
      { stack: 'Motion / GSAP', keywords: ['SplitText', 'clipPath animation'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: 'clip-path inset을 이용한 와이프 리빌',
      code: `.reveal-box {
  clip-path: inset(0 0 100% 0);
  transition: clip-path 600ms cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal-box.is-visible {
  clip-path: inset(0 0 0 0);
}`,
      renderCode: (p) => `.reveal-line {
  clip-path: inset(0 0 100% 0);
  transition: clip-path ${Math.round(p.duration ?? 600)}ms cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: calc(var(--line-index, 0) * ${Math.round(p.stagger ?? 70)}ms);
}
.reveal-line.is-visible {
  clip-path: inset(0 0 0 0);
}`,
    },
    params: [
      { key: 'duration', label: '리빌 시간', min: 250, max: 1100, step: 50, defaultValue: 600, unit: 'ms' },
      { key: 'stagger', label: '줄 간격 시차', min: 20, max: 160, step: 10, defaultValue: 70, unit: 'ms' },
    ],
    symptomIds: ['abrupt-transition', 'cluttered-entrance'],
  },
  {
    id: 'directional-continuity',
    code: 'TR-03',
    nameEn: 'Directional Continuity',
    nameKo: '방향성 연속 전환',
    aliases: ['Spatial Axis Navigation', 'Directional Slide', '방향성 슬라이드'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App'],
    phases: ['전환 (Transition)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '탭·온보딩·스텝 이동 시 이전/다음의 공간 축(좌↔우, 상↔하)에 맞춰 진입·이탈 방향을 일치시켜 사용자의 현재 위치 지도를 유지합니다.',
    principle:
      '다음 단계로 갈 때는 새 화면이 오른쪽에서 들어오고, 이전 단계로 돌아갈 때는 왼쪽에서 들어오면 사용자는 별도 설명 없이도 화면의 공간적 순서와 계층을 머릿속에 그립니다.',
    beforeSummary: '어느 탭을 누르든 같은 방향으로 페이드되거나 즉시 바뀌어 진행 방향 감각이 없습니다.',
    afterSummary: '인덱스 변화(+1 / -1)에 따라 좌우 슬라이드 방향이 자동으로 맞춰져 흐름이 명쾌합니다.',
    reviews: [
      {
        context: '온보딩 위저드 / 탭 전환 리뷰',
        symptom: '뒤로가기를 눌렀는데도 다음 화면처럼 오른쪽에서 튀어나와서 헷갈려요.',
        script:
          '이전 인덱스 대비 방향(direction: +1/-1)을 계산해서 Directional Continuity를 적용해 주세요. 뒤로갈 땐 왼쪽에서 들어와야 자연스럽습니다.',
      },
    ],
    antiPatterns: [
      '이동 거리를 화면 폭 전체(100%)로 잡으면 데스크톱 넓은 화면에서는 어지럽습니다. 웹 탭은 24~48px 짧은 슬라이드 + 페이드 조합이 훨씬 쾌적합니다.',
    ],
    relatedIds: ['shared-indicator-pill', 'shared-element-morph', 'cross-zoom-dissolve'],
    techKeywords: [
      { stack: 'Motion', keywords: ['AnimatePresence custom={direction}', 'x: dir * 40'] },
      { stack: 'Web Platform', keywords: ['View Transitions types (forwards / backwards)'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '방향성(direction)에 따른 슬라이드 전환',
      code: `<AnimatePresence mode="wait" custom={direction}>
  <motion.div
    key={step}
    custom={direction}
    initial={{ x: direction * 48, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: direction * -48, opacity: 0 }}
    transition={{ duration: 0.27 }}
  />
</AnimatePresence>`,
      renderCode: (p) => `<AnimatePresence mode="wait" custom={direction}>
  <motion.div
    key={step}
    custom={direction}
    initial={{ x: direction * ${Math.round(p.offset ?? 48)}, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: direction * -${Math.round(p.offset ?? 48)}, opacity: 0 }}
    transition={{ duration: ${((p.duration ?? 270) / 1000).toFixed(2)}, ease: [0.16, 1, 0.3, 1] }}
  />
</AnimatePresence>`,
    },
    params: [
      { key: 'offset', label: '슬라이드 이동폭', min: 12, max: 120, step: 6, defaultValue: 48, unit: 'px' },
      { key: 'duration', label: '전환 시간', min: 150, max: 600, step: 30, defaultValue: 270, unit: 'ms' },
    ],
    symptomIds: ['abrupt-transition', 'jarring-panel-toggle'],
  },
  {
    id: 'cross-zoom-dissolve',
    code: 'TR-04',
    nameEn: 'Cross-Zoom & Dissolve',
    nameKo: '크로스 줌 · 디졸브',
    aliases: ['Z-Axis Transition', 'Depth Zoom', '계층 깊이 전환'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App', '3D · Three.js'],
    phases: ['전환 (Transition)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '부모-자식 계층 이동 시 미세한 스케일(Z축) 변화와 투명도 교차를 결합해 화면 안으로 "깊이 들어가는" 공간감을 전달합니다.',
    principle:
      '좌우 이동은 동등한 계층(형제)을 뜻하고, Z축 줌(확대/축소)은 상위↔하위 계층 진입을 뜻합니다. 0.94 → 1.0 정도의 미세한 스케일 차이와 블러/페이드를 섞으면 우아한 깊이 전환이 됩니다.',
    beforeSummary: '하위 메뉴로 진입해도 평면적으로 뚝 바뀌어 계층 깊이가 느껴지지 않습니다.',
    afterSummary: '이전 화면이 뒤로 살짝 물러나며(0.95) 새 화면이 앞에서 안착해 명확한 Z축 깊이를 만듭니다.',
    reviews: [
      {
        context: '폴더/대시보드 드릴다운 리뷰',
        symptom: '상위 카테고리에서 하위 뷰로 들어갔다는 계층감이 약해요.',
        script:
          '좌우 슬라이드 대신 Cross-Zoom을 적용해 보죠. 진입 시 이전 뷰는 scale 0.94로 물러나고 새 뷰가 1.06→1.0으로 안착하면 깊이감이 생깁니다.',
      },
    ],
    antiPatterns: [
      '스케일 폭을 0.5 → 1.5처럼 과하게 주면 멀미(Motion Sickness)를 유발합니다. 0.92~1.08 범위의 절제된 변화가 핵심입니다.',
    ],
    relatedIds: ['directional-continuity', 'focus-dimming', 'depth-of-field-fog'],
    techKeywords: [
      { stack: 'CSS', keywords: ['transform: scale()', 'filter: blur()', '@starting-style'] },
      { stack: 'Motion / Android', keywords: ['Material Shared Z-Axis', 'scale + opacity'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Z축 깊이 진입 전환',
      code: `<motion.section
  initial={{ opacity: 0, scale: 1.06, filter: 'blur(4px)' }}
  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
  exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
/>`,
      renderCode: (p) => {
        const delta = (p.zoomDelta ?? 6) / 100;
        const blur = Math.round(p.blur ?? 4);
        return `<motion.section
  initial={{ opacity: 0, scale: ${(1 + delta).toFixed(2)}, filter: 'blur(${blur}px)' }}
  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
  exit={{ opacity: 0, scale: ${(1 - delta).toFixed(2)}, filter: 'blur(${blur}px)' }}
  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
/>`;
      },
    },
    params: [
      { key: 'zoomDelta', label: '줌 강도 (%)', min: 2, max: 14, step: 1, defaultValue: 6, unit: '%' },
      { key: 'blur', label: '전환 블러', min: 0, max: 10, step: 1, defaultValue: 4, unit: 'px' },
    ],
    symptomIds: ['abrupt-transition'],
  },
  {
    id: 'container-transform',
    code: 'TR-05',
    nameEn: 'Container Transform',
    nameKo: '컨테이너 전환',
    aliases: ['Expanding Surface', 'FAB to Sheet', '트리거 확장 모달'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App'],
    phases: ['전환 (Transition)', '상호작용 (Interact)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '버튼·FAB·검색바 자체가 모서리 반경과 크기를 확장해 모달이나 패널로 변신함으로써, "어디서 열린 창인지" 출처를 명확히 연결합니다.',
    principle:
      '화면 정중앙에 갑자기 팝업이 뜨면 방금 누른 버튼과의 인과관계가 끊어집니다. 트리거 자체가 컨테이너로 커지면 시선 이동 거리가 최소화되고 물리적 일관성이 높아집니다.',
    beforeSummary: '버튼을 눌렀는데 전혀 다른 위치에서 모달이 퍽 나타나 맥락이 어색합니다.',
    afterSummary: '누른 버튼 자체가 부드럽게 확장되어 입력 패널로 변신하고, 닫을 때 원래 버튼으로 수축합니다.',
    reviews: [
      {
        context: '작성 버튼 / 빠른 검색 모달 리뷰',
        symptom: '우측 하단 버튼을 눌렀는데 중앙에 모달이 뜬금없이 떠요.',
        script:
          'Container Transform 패턴을 적용해서 누른 버튼 자체가 확장되며 작성 시트가 되도록 연결하면 인과관계가 훨씬 명확해집니다.',
      },
    ],
    antiPatterns: [
      '컨테이너가 커지는 동안 내부 텍스트가 줄바꿈되며 흔들리지 않도록 내부 콘텐츠는 크로스페이드(빠른 퇴장 → 살짝 지연 등장)로 처리하세요.',
    ],
    relatedIds: ['shared-element-morph', 'dynamic-height-accordion', 'focus-dimming', 'spring-physics'],
    techKeywords: [
      { stack: 'Motion', keywords: ['layout', 'layoutId', 'borderRadius interpolation'] },
      { stack: 'Material / Web', keywords: ['Container Transform', 'Popover + @starting-style'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '트리거에서 패널로 변신하는 컨테이너',
      code: `<motion.div
  layout
  style={{ borderRadius: open ? 18 : 999 }}
  transition={{ type: 'spring', stiffness: 340, damping: 28 }}
>
  {open ? <ComposerPanel /> : <TriggerButton />}
</motion.div>`,
      renderCode: (p) => `<motion.div
  layout
  style={{ borderRadius: open ? 18 : 999 }}
  transition={{ type: 'spring', stiffness: ${Math.round(p.stiffness ?? 340)}, damping: 28 }}
>
  {open ? <ComposerPanel /> : <TriggerButton />}
</motion.div>`,
    },
    params: [
      { key: 'stiffness', label: '확장 탄력', min: 180, max: 520, step: 20, defaultValue: 340 },
    ],
    symptomIds: ['abrupt-transition', 'jarring-panel-toggle'],
  },
  {
    id: 'shared-indicator-pill',
    code: 'TR-06',
    nameEn: 'Shared Indicator / Sliding Pill',
    nameKo: '공유 인디케이터 · 슬라이딩 필',
    aliases: ['Animated Tab Underline', 'Segmented Control Pill', '활성 바 이동'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App'],
    phases: ['전환 (Transition)', '상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '탭이나 세그먼트 컨트롤을 바꿀 때 활성 배경(Pill) 또는 밑줄이 선택 항목 사이를 미끄러져 이동해, 상태 전환에 즉각적인 연속성을 부여합니다.',
    principle:
      '실무 UI에서 가장 자주 쓰이면서도 체감 품질 차이가 큰 패턴입니다. 하나의 인디케이터가 이전 탭에서 다음 탭으로 물리적으로 이동하면, 눈이 현재 활성 위치를 놓치지 않고 자연스럽게 따라갑니다.',
    beforeSummary: '탭 배경이 이전 항목에서 사라지고 새 항목에 퍽 켜져 투박하게 끊깁니다.',
    afterSummary: '활성 필(Pill)이 스프링 탄력으로 너비와 위치를 보간하며 매끄럽게 미끄러집니다.',
    reviews: [
      {
        context: '상단 네비게이션 / 필터 세그먼트 리뷰',
        symptom: '탭 전환할 때 활성 표시가 너무 뚝뚝 끊겨서 기본 HTML 같은 느낌이에요.',
        script:
          'Shared Indicator(Sliding Pill) 패턴을 적용해서 활성 배경에 layoutId(또는 CSS Anchor Positioning)로 슬라이딩 보간을 걸어주죠.',
      },
    ],
    antiPatterns: [
      '시각적 인디케이터만 옮기고 aria-selected나 aria-current 상태를 누락하면 스크린 리더 사용자가 현재 탭을 알 수 없습니다.',
      '강제 색상 모드(forced-colors)에서도 활성 표시가 사라지지 않도록 대비를 유지해야 합니다.',
    ],
    relatedIds: ['shared-element-morph', 'directional-continuity', 'spring-physics'],
    techKeywords: [
      { stack: 'Motion', keywords: ['layoutId="active-pill"', 'LayoutGroup', 'type: "spring"'] },
      { stack: 'CSS Modern', keywords: ['anchor-name', 'position-anchor', 'anchor(self-start)'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'Motion layoutId로 슬라이딩 탭 필 구현',
      code: `{tabs.map((tab) => (
  <button key={tab.id} aria-selected={active === tab.id}>
    {active === tab.id && (
      <motion.span
        layoutId="active-pill"
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="pill-bg"
      />
    )}
    <span className="relative z-10">{tab.label}</span>
  </button>
))}`,
      renderCode: (p) => `{tabs.map((tab) => (
  <button key={tab.id} role="tab" aria-selected={active === tab.id}>
    {active === tab.id && (
      <motion.span
        layoutId="active-pill"
        transition={{
          type: 'spring',
          stiffness: ${Math.round(p.stiffness ?? 400)},
          damping: ${Math.round(p.damping ?? 30)},
        }}
        className="pill-bg"
      />
    )}
    <span className="relative z-10">{tab.label}</span>
  </button>
))}`,
    },
    params: [
      { key: 'stiffness', label: '이동 탄력 (Stiffness)', min: 220, max: 560, step: 20, defaultValue: 400 },
      { key: 'damping', label: '안착 감쇠 (Damping)', min: 18, max: 42, step: 2, defaultValue: 30 },
    ],
    symptomIds: ['jarring-panel-toggle', 'abrupt-transition'],
  },
  {
    id: 'dynamic-height-accordion',
    code: 'TR-07',
    nameEn: 'Dynamic Height & Accordion',
    nameKo: '동적 높이 · 아코디언 보간',
    aliases: ['Intrinsic Size Animation', 'Grid 0fr to 1fr', 'interpolate-size'],
    category: 'transitions-continuity',
    domains: ['Web UI', 'App'],
    phases: ['전환 (Transition)', '상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '내부 콘텐츠 높이가 가변적인 아코디언·FAQ·필터 패널을 `max-height` 꼼수 없이 자연스러운 높이 보간으로 여닫습니다.',
    principle:
      '과거에는 `max-height: 999px` 꼼수 때문에 닫힐 때 시간 지연이 생겼습니다. CSS `grid-template-rows: 0fr → 1fr`이나 최신 `interpolate-size: allow-keywords` / `calc-size(auto, size)`를 쓰면 콘텐츠의 실제 고유 높이에 맞춰 정확히 보간됩니다.',
    beforeSummary: '항목을 누르면 본문이 즉시 튀어나오며 아래 요소들이 한꺼번에 밀려나 산만합니다.',
    afterSummary: '고유 높이(auto)에 맞춰 부드럽게 펼쳐지고 내부 텍스트가 살짝 페이드되어 안정적입니다.',
    reviews: [
      {
        context: 'FAQ / 사이드바 필터 패널 리뷰',
        symptom: '필터를 접고 펼 때마다 화면 전체가 퍽퍽 점프해서 읽던 위치를 놓쳐요.',
        script:
          'grid-template-rows 0fr→1fr(또는 interpolate-size: allow-keywords)로 Dynamic Height Accordion 보간을 280~320ms로 넣어주면 훨씬 차분해집니다.',
      },
    ],
    antiPatterns: [
      '접힌 콘텐츠에 focusable 요소가 남아 있으면 탭 키가 숨겨진 영역으로 들어갑니다. 닫힘 상태에서는 inert나 hidden·aria-expanded 동기화를 챙기세요.',
      'prefers-reduced-motion 환경에서는 크기 보간을 끄고 즉시 전환하는 것이 안전합니다.',
    ],
    relatedIds: ['container-transform', 'easing-curve', 'shared-indicator-pill'],
    techKeywords: [
      { stack: 'CSS Modern', keywords: ['interpolate-size: allow-keywords', 'calc-size(auto, size)', 'grid-template-rows: 0fr -> 1fr'] },
      { stack: 'Accessibility', keywords: ['aria-expanded', 'prefers-reduced-motion'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: '고유 높이 보간 (Modern + Grid Fallback)',
      code: `.accordion-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.accordion-body[data-open="true"] {
  grid-template-rows: 1fr;
}
.accordion-inner { overflow: hidden; }`,
      renderCode: (p) => `/* Modern: :root { interpolate-size: allow-keywords; } + block-size: 0 -> auto */
.accordion-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows ${Math.round(p.duration ?? 320)}ms cubic-bezier(0.16, 1, 0.3, 1);
}
.accordion-body[data-open="true"] {
  grid-template-rows: 1fr;
}
.accordion-inner { overflow: hidden; }`,
    },
    params: [
      { key: 'duration', label: '열림/닫힘 시간', min: 160, max: 650, step: 20, defaultValue: 320, unit: 'ms' },
    ],
    symptomIds: ['jarring-panel-toggle', 'abrupt-transition'],
  },

  // =========================================================================
  // 3. MICRO-INTERACTIONS & TACTILE FEEDBACK (MI-01 ~ MI-07)
  // =========================================================================
  {
    id: 'squish-press-feedback',
    code: 'MI-01',
    nameEn: 'Squish & Press Feedback',
    nameKo: '압축 · 눌림 피드백',
    aliases: ['Tactile Press', 'Active Scale', '손맛 피드백'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '포인터를 누르는 순간 요소를 미세하게 축소(scale 0.95~0.97)했다가 뗄 때 복원해 물리적 버튼을 누르는 듯한 즉각적인 손맛을 줍니다.',
    principle:
      '색상만 바뀌는 버튼은 정적입니다. 누르는 즉시(50~80ms) 물리적으로 들어가고, 손을 떼는 순간 살짝 탄성 있게 되돌아오면 터치/클릭이 확실히 인식되었다는 확신을 줍니다.',
    beforeSummary: '클릭해도 색상만 미세하게 바뀌어 눌렀다는 물리적 감각이 약합니다.',
    afterSummary: '누르는 순간 즉각 들어가고 뗄 때 쫀득하게 복원되어 반응성이 살아납니다.',
    reviews: [
      {
        context: '주요 CTA / 모바일 버튼 리뷰',
        symptom: '버튼을 눌러도 뭔가 죽어 있는 느낌이고 반응이 심심해요.',
        script:
          'active 상태에서 scale(0.96)으로 빠르게 눌리고 뗄 때 스프링으로 복원되는 Squish Press Feedback을 기본 버튼 토큰에 넣어두죠.',
      },
    ],
    antiPatterns: [
      '큰 카드(화면 50% 이상)에 0.92처럼 과한 축소를 주면 화면이 출렁거립니다. 요소가 클수록 축소 폭을 줄여야 합니다(예: 0.985).',
    ],
    relatedIds: ['spring-physics', 'morphing-state-button', 'magnetic-pull'],
    techKeywords: [
      { stack: 'CSS', keywords: [':active { transform: scale(0.96); }', 'touch-action: manipulation'] },
      { stack: 'Motion', keywords: ['whileTap={{ scale: 0.95 }}', 'whileHover'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '즉각 반응하는 Tactile 버튼',
      code: `<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.94 }}
  transition={{ type: 'spring', stiffness: 500, damping: 24 }}
>
  Apply Pattern
</motion.button>`,
      renderCode: (p) => `<motion.button
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: ${(p.pressScale ?? 0.94).toFixed(2)} }}
  transition={{ type: 'spring', stiffness: 520, damping: 22 }}
>
  Apply Pattern
</motion.button>`,
    },
    params: [
      { key: 'pressScale', label: '눌림 비율', min: 0.86, max: 0.98, step: 0.01, defaultValue: 0.94 },
    ],
    symptomIds: ['flat-interaction'],
  },
  {
    id: 'magnetic-pull',
    code: 'MI-02',
    nameEn: 'Magnetic Pull',
    nameKo: '마그네틱 호버',
    aliases: ['Cursor Attraction', 'Magnetic Button', '자석 끌림'],
    category: 'micro-interactions',
    domains: ['Web UI'],
    phases: ['상호작용 (Interact)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '마우스 커서가 버튼 영역에 진입하면 요소가 커서 방향으로 미세하게 끌려오고, 벗어나면 스프링으로 제자리에 돌아오는 감각적 상호작용입니다.',
    principle:
      '커서의 상대 좌표를 버튼 이동량(보통 15~30% 감쇠)으로 매핑하면 인터페이스가 사용자의 의도를 먼저 감지하고 맞이하는 듯한 고급스러운 반응성을 만듭니다.',
    beforeSummary: '호버 시 정적인 테두리/배경색만 바뀌어 평범합니다.',
    afterSummary: '커서 위치를 따라 버튼과 내부 텍스트가 미세하게 끌려오며 살아 있는 듯한 반응감을 줍니다.',
    reviews: [
      {
        context: '포트폴리오 / 브랜드 랜딩 CTA 리뷰',
        symptom: '히어로 섹션의 메인 버튼이 브랜드 무드에 비해 너무 평범해요.',
        script:
          '데스크톱 포인터 환경(@media (pointer: fine)) 한정으로 강도 0.25 정도의 Magnetic Pull을 주면 인터랙션 완성도가 확 올라갑니다.',
      },
    ],
    antiPatterns: [
      '끌림 범위를 너무 크게 잡으면 사용자가 버튼 끝을 클릭하려다 오히려 커서가 빠져나가는(hit-target 이탈) 문제가 생깁니다.',
      '터치 기기에서는 호버가 없으므로 pointer: fine 환경에서만 활성화해야 합니다.',
    ],
    relatedIds: ['squish-press-feedback', 'follow-through', 'mouse-parallax-rig'],
    techKeywords: [
      { stack: 'JS / Motion', keywords: ['getBoundingClientRect()', 'useMotionValue', 'useSpring'] },
      { stack: 'CSS', keywords: ['@media (pointer: fine)'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '커서 상대 좌표 기반 마그네틱 오프셋 계산',
      code: `const strength = 0.30;
const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
x.set(dx);
y.set(dy);`,
      renderCode: (p) => `const strength = ${(p.strength ?? 0.3).toFixed(2)};
const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
x.set(dx);
y.set(dy);`,
    },
    params: [
      { key: 'strength', label: '자석 끌림 강도', min: 0.1, max: 0.55, step: 0.05, defaultValue: 0.3 },
    ],
    symptomIds: ['flat-interaction'],
  },
  {
    id: 'follow-through',
    code: 'MI-03',
    nameEn: 'Follow-Through & Secondary Motion',
    nameKo: '후속 동작 · 보조 모션',
    aliases: ['Overlapping Action', 'Secondary Motion', '관성 지연'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App', '3D · Three.js'],
    phases: ['상호작용 (Interact)', '전환 (Transition)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '주 요소(카드·버튼)가 이동하고 멈춘 뒤, 내부 아이콘·배지·그림자 같은 보조 요소가 아주 미세하게 늦게 따라와 멈추도록 해 깊이와 디테일을 더합니다.',
    principle:
      '현실에서는 몸이 멈춰도 옷자락이나 머리카락이 한 박자 늦게 멈춥니다. UI에서도 컨테이너와 내부 레이어에 서로 다른 감쇠·지연을 주면 평면적인 박스가 입체적인 조립품처럼 느껴집니다.',
    beforeSummary: '카드와 내부 아이콘·배지가 하나의 통짜 이미지처럼 완전히 똑같이 움직입니다.',
    afterSummary: '배경 패널이 먼저 움직이고 아이콘과 라벨이 미세하게 뒤따라 안착해 정교한 레이어감을 만듭니다.',
    reviews: [
      {
        context: '네비게이션 카드 / 토글 스위치 리뷰',
        symptom: '카드가 움직이긴 하는데 뭔가 통짜 스티커가 움직이는 느낌이에요.',
        script:
          '컨테이너가 이동할 때 내부 아이콘과 서브 라벨에 30~50ms 늦은 Follow-Through를 걸어서 레이어가 분리된 느낌을 줘 봅시다.',
      },
    ],
    antiPatterns: [
      '보조 모션이 주 모션보다 더 눈에 띄거나 지연이 너무 크면(150ms 이상) 오히려 UI가 분리되어 고장 난 것처럼 보입니다.',
    ],
    relatedIds: ['anticipation', 'parallax-depth', 'spring-physics'],
    techKeywords: [
      { stack: 'Motion', keywords: ['staggered layer springs', 'useTransform lag'] },
      { stack: 'Animation Principles', keywords: ['Follow-Through', 'Overlapping Action'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '주 요소와 보조 레이어의 감쇠 차이로 후속 동작 구현',
      code: `<motion.div animate={{ x }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
  <motion.span animate={{ x: x * 0.12 }} transition={{ type: 'spring', stiffness: 128, damping: 14 }}>
    Icon
  </motion.span>
</motion.div>`,
      renderCode: (p) => {
        const lag = p.lag ?? 3;
        const iconStiffness = 200 - lag * 24;
        return `<motion.div animate={{ x }} transition={{ type: 'spring', stiffness: 320, damping: 28 }}>
  <motion.span
    animate={{ x: x * 0.12 }}
    transition={{ type: 'spring', stiffness: ${iconStiffness}, damping: 14 }}
  >
    Icon
  </motion.span>
</motion.div>`;
      },
    },
    params: [
      { key: 'lag', label: '보조 레이어 지연감', min: 1, max: 5, step: 1, defaultValue: 3, unit: '단계' },
    ],
    symptomIds: ['flat-interaction', 'robotic-motion'],
  },
  {
    id: 'focus-dimming',
    code: 'MI-04',
    nameEn: 'Focus Dimming & Spotlight',
    nameKo: '주변 감광 · 스포트라이트',
    aliases: ['Sibling Dimming', 'Backdrop Blur Focus', '시선 집중 감광'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)', '전환 (Transition)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '활성화된 요소만 선명하게 강조하는 대신, 나머지 주변 요소의 명도·채도·투명도를 낮춰 시선을 자연스럽게 한 곳으로 모읍니다.',
    principle:
      '대비를 높이는 가장 우아한 방법은 주인공을 과하게 키우는 것이 아니라, 주변 배경을 한 톤 조용히 물러나게(Dimming) 만드는 것입니다.',
    beforeSummary: '선택하거나 호버한 항목과 주변 항목의 대비가 약해 어디에 집중해야 할지 모호합니다.',
    afterSummary: '관심 대상 외의 형제 요소들이 부드럽게 어두워지고 흐려져 시선이 즉각 집중됩니다.',
    reviews: [
      {
        context: '비교 카드 / 커맨드 팔레트 리뷰',
        symptom: '카드에 마우스를 올려도 정보가 너무 많아서 어느 걸 보고 있는지 한눈에 안 들어와요.',
        script:
          '호버된 카드만 키우지 말고, 나머지 형제 카드의 opacity를 0.45로 낮추는 Focus Dimming을 걸면 훨씬 차분하고 집중도가 높아집니다.',
      },
    ],
    antiPatterns: [
      '나머지 요소를 완전히 안 보이게(opacity 0.1 이하) 만들면 사용자가 옆 항목으로 시선을 옮겨 비교하기 어려워집니다. 0.4~0.55가 적당합니다.',
    ],
    relatedIds: ['depth-of-field-fog', 'container-transform', 'cross-zoom-dissolve'],
    techKeywords: [
      { stack: 'CSS', keywords: [':has(:hover) > :not(:hover)', 'backdrop-filter: blur()', 'opacity'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: '순수 CSS :has()로 형제 요소 감광',
      code: `.card-grid:has(.card:hover) .card:not(:hover) {
  opacity: 0.40;
  filter: saturate(0.5);
}`,
      renderCode: (p) => `.card-grid:has(.card:hover) .card:not(:hover) {
  opacity: ${(p.dimOpacity ?? 0.4).toFixed(2)};
  filter: saturate(0.5);
}`,
    },
    params: [
      { key: 'dimOpacity', label: '주변 요소 투명도', min: 0.2, max: 0.85, step: 0.05, defaultValue: 0.4 },
    ],
    symptomIds: ['cluttered-entrance'],
  },
  {
    id: 'shimmer-optimistic',
    code: 'MI-05',
    nameEn: 'Shimmer & Optimistic State',
    nameKo: '로딩 리듬과 낙관적 UI',
    aliases: ['Skeleton Shimmer', 'Optimistic Update', '체감 속도 연출'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App'],
    phases: ['진입 (Enter)', '상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '네트워크 대기 시간을 빈 화면이나 멈춘 스피너 대신, 좌→우로 흐르는 빛 리듬(Shimmer)과 즉각적인 상태 반영(Optimistic)으로 감춰 체감 속도를 높입니다.',
    principle:
      '인간의 뇌는 정지된 스피너보다 "레이아웃의 윤곽이 보이고 빛이 흐르는 진행감"이 있을 때 대기 시간을 훨씬 짧게 인식합니다. 좋아요·북마크처럼 실패 확률이 낮은 액션은 응답을 기다리지 않고 즉시 상태를 전환합니다.',
    beforeSummary: '버튼 클릭 후 서버 응답이 올 때까지 0.8초간 아무 반응이 없어 먹통처럼 느껴집니다.',
    afterSummary: '클릭 즉시 낙관적으로 상태를 반영하고, 데이터 영역은 부드러운 Shimmer 후 자연스럽게 크로스페이드됩니다.',
    reviews: [
      {
        context: '피드 로딩 / 좋아요 액션 리뷰',
        symptom: 'API 응답이 600ms밖에 안 되는데 앱이 엄청 느리게 느껴져요.',
        script:
          '스피너 대신 카드 골격을 보여주는 Skeleton Shimmer를 깔고, 토글 버튼은 Optimistic State로 즉시 반응하게 바꾸면 체감 속도가 두 배 빨라집니다.',
      },
    ],
    antiPatterns: [
      'Shimmer 빛이 너무 빠르거나(0.6s 미만) 번쩍이면 불안감을 줍니다. 1.5s~2.0s의 잔잔한 흐름이 좋습니다.',
    ],
    relatedIds: ['morphing-state-button', 'squish-press-feedback', 'stagger-choreography'],
    techKeywords: [
      { stack: 'CSS', keywords: ['linear-gradient shimmer', 'background-position keyframes'] },
      { stack: 'React', keywords: ['useOptimistic', 'Skeleton placeholder'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: '부드러운 스켈레톤 Shimmer 웨이브',
      code: `.skeleton {
  background: linear-gradient(90deg, #1f2937 25%, #374151 50%, #1f2937 75%);
  background-size: 200% 100%;
  @media (prefers-reduced-motion: no-preference) {
    animation: shimmer 1600ms infinite linear;
  }
}`,
      renderCode: (p) => `.skeleton {
  background: linear-gradient(90deg, #1f2937 25%, #374151 50%, #1f2937 75%);
  background-size: 200% 100%;
  @media (prefers-reduced-motion: no-preference) {
    animation: shimmer ${Math.round(p.speed ?? 1600)}ms infinite linear;
  }
}`,
    },
    params: [
      { key: 'speed', label: '빛 흐름 주기', min: 800, max: 2800, step: 200, defaultValue: 1600, unit: 'ms' },
    ],
    symptomIds: ['flat-interaction', 'invisible-state-error'],
  },
  {
    id: 'morphing-state-button',
    code: 'MI-06',
    nameEn: 'Morphing State Button',
    nameKo: '상태 변형 버튼 · 아이콘 모핑',
    aliases: ['State Machine Button', 'Copy to Check Morph', 'Submit Feedback'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)', '전환 (Transition)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '대기 → 처리 중 → 완료 같은 컴포넌트 내부 상태 변화를 별도 토스트 없이 버튼 자체의 형태·아이콘·색상 모핑으로 매끄럽게 전달합니다.',
    principle:
      '사용자의 시선은 방금 클릭한 버튼 위에 머물러 있습니다. 화면 구석에 토스트를 띄우는 대신 버튼 그 자리에서 스피너와 체크마크로 변형되면 시선 분산 없이 즉각적인 성취감과 확신을 얻습니다.',
    beforeSummary: '라벨 텍스트만 뚝 바뀌고 버튼 폭이 튀어 처리 과정이 불명확하고 거칠어 보입니다.',
    afterSummary: '버튼 폭과 색상이 부드럽게 변형되고 아이콘이 축소·확대 교차되며 상태 흐름이 한눈에 읽힙니다.',
    reviews: [
      {
        context: '저장 / 복사 / 결제 CTA 버튼 리뷰',
        symptom: '저장 버튼을 눌렀는데 처리가 된 건지 텍스트만 바뀌어서 잘 안 보여요.',
        script:
          '버튼 자체에 Idle → Loading → Success를 잇는 Morphing State Button 패턴을 넣어서, 눌렀던 자리에서 체크 아이콘으로 변신하게 만들죠.',
      },
    ],
    antiPatterns: [
      '성공 상태(Success)가 너무 빨리(300ms 미만) 원복되면 사용자가 완료 여부를 놓칩니다. 최소 1.2~1.8초 유지 후 복귀하세요.',
      '상태 변화는 aria-live="polite" 또는 명확한 버튼 텍스트와 함께 전달해 스크린 리더 접근성을 확보하세요.',
    ],
    relatedIds: ['squish-press-feedback', 'overshoot-settle', 'error-shake-nudge'],
    techKeywords: [
      { stack: 'Motion', keywords: ['AnimatePresence mode="popLayout"', 'layout', 'initial/exit scale'] },
      { stack: 'Accessibility', keywords: ['aria-live="polite"', 'aria-busy'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: 'AnimatePresence로 버튼 내부 상태 모핑',
      code: `<motion.button layout transition={{ duration: 0.24 }}>
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={status}
      initial={{ opacity: 0, y: 8, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.85 }}
      transition={{ duration: 0.24 }}
    >
      {labelByStatus[status]}
    </motion.span>
  </AnimatePresence>
</motion.button>`,
      renderCode: (p) => {
        const sec = ((p.duration ?? 240) / 1000).toFixed(2);
        return `<motion.button layout transition={{ duration: ${sec}, ease: [0.16, 1, 0.3, 1] }}>
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={status}
      initial={{ opacity: 0, y: 8, scale: 0.85 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.85 }}
      transition={{ duration: ${sec} }}
    >
      {labelByStatus[status]}
    </motion.span>
  </AnimatePresence>
</motion.button>`;
      },
    },
    params: [
      { key: 'duration', label: '상태 전환 속도', min: 140, max: 460, step: 20, defaultValue: 240, unit: 'ms' },
    ],
    symptomIds: ['invisible-state-error', 'flat-interaction'],
  },
  {
    id: 'error-shake-nudge',
    code: 'MI-07',
    nameEn: 'Error Shake & Nudge',
    nameKo: '오류 흔들림 · 넛지',
    aliases: ['Invalid Shake', 'Head-Shake Rejection', '오류 진동'],
    category: 'micro-interactions',
    domains: ['Web UI', 'App'],
    phases: ['상호작용 (Interact)'],
    difficulty: '기초',
    demoMode: 'interactive',
    intent: '비밀번호 불일치·필수 입력 누락 등 거부된 액션에 짧은 수평 감쇠 진동을 주어, 사용자가 오류 문구를 읽기 전에 즉시 문제를 인지하게 합니다.',
    principle:
      '사람이 고개를 좌우로 젓는 "아니오" 제스처를 UI에 옮긴 기법입니다. 점차 폭이 줄어드는 2~3회 수평 진동(350ms 내외)은 색약 사용자에게도 오류 상태를 직관적으로 전달합니다.',
    beforeSummary: '빨간 테두리와 작은 안내 문구만 떠서 키보드에 시선이 가 있으면 오류를 놓치기 쉽습니다.',
    afterSummary: '입력창이 짧고 명쾌하게 좌우로 흔들리며 시선을 즉각 오류 지점으로 끌어당깁니다.',
    reviews: [
      {
        context: '로그인 폼 / 결제 검증 리뷰',
        symptom: '유효성 검사에 걸렸는데 에러 문구가 작아서 왜 안 넘어가는지 한참 찾게 돼요.',
        script:
          '에러 메시지만 띄우지 말고, 실패한 필드에 380ms짜리 Error Shake Nudge(진폭 8~10px 감쇠)를 걸어서 즉시 시선을 잡아주죠.',
      },
    ],
    antiPatterns: [
      '화면 전체나 큰 모달을 흔들면 멀미와 불쾌감을 유발합니다. 반드시 문제가 발생한 개별 입력 필드나 작은 폼 카드에만 적용하세요.',
      '진동이 500ms 이상 길거나 반복되면 공격적으로 느껴집니다. 300~420ms 단발성 감쇠가 적절합니다.',
    ],
    relatedIds: ['morphing-state-button', 'anticipation', 'overshoot-settle'],
    techKeywords: [
      { stack: 'CSS', keywords: ['@keyframes shake { translateX }', 'prefers-reduced-motion fallback'] },
      { stack: 'Motion', keywords: ['x: [0, -10, 10, -6, 6, -2, 0]', 'role="alert"'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '감쇠하는 수평 오류 흔들림',
      code: `<motion.div
  animate={hasError ? { x: [0, -10, 10, -6, 6, -2, 0] } : { x: 0 }}
  transition={{ duration: 0.38, ease: 'easeInOut' }}
/>`,
      renderCode: (p) => {
        const a = Math.round(p.amplitude ?? 10);
        const a2 = Math.round(a * 0.6);
        const a3 = Math.max(1, Math.round(a * 0.25));
        const sec = ((p.duration ?? 380) / 1000).toFixed(2);
        return `<motion.div
  animate={hasError ? { x: [0, -${a}, ${a}, -${a2}, ${a2}, -${a3}, 0] } : { x: 0 }}
  transition={{ duration: ${sec}, ease: 'easeInOut' }}
/>`;
      },
    },
    params: [
      { key: 'amplitude', label: '흔들림 폭', min: 4, max: 18, step: 2, defaultValue: 10, unit: 'px' },
      { key: 'duration', label: '진동 시간', min: 220, max: 620, step: 20, defaultValue: 380, unit: 'ms' },
    ],
    symptomIds: ['invisible-state-error'],
  },
];
