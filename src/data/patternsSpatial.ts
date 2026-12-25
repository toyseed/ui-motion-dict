import type { MotionPattern } from '../types/pattern';

export const SPATIAL_PATTERNS: MotionPattern[] = [
  // =========================================================================
  // 4. SCROLL & NARRATIVE PACING (SR-01 ~ SR-07)
  // =========================================================================
  {
    id: 'scroll-linked-progress',
    code: 'SR-01',
    nameEn: 'Scroll-Linked Progress',
    nameKo: '스크롤 연동 변환',
    aliases: ['Scrubbing', 'Scroll-Driven Animation', '스크롤 타임라인'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll'],
    phases: ['스크롤 (Scroll)'],
    difficulty: '기초',
    demoMode: 'scrub',
    intent: '애니메이션을 시간(초)이 아니라 사용자의 스크롤 진행률(0~100%)에 직접 묶어, 사용자가 직접 재생 바를 조종하는 듯한 주도감을 줍니다.',
    principle:
      '단순히 뷰포트에 닿았을 때 한 번 재생되는 Trigger 방식과 달리, Scroll-Linked(Scrub) 방식은 스크롤을 올리면 되감기고 내리면 전진해 콘텐츠와 사용자 입력이 1:1로 맞물립니다.',
    beforeSummary: '스크롤하다 특정 지점에 닿으면 한 번 재생되고 끝나버려 상호작용감이 약합니다.',
    afterSummary: '스크롤 진행률에 따라 회전·확대·진행 막대가 실시간으로 정밀하게 연동됩니다.',
    reviews: [
      {
        context: '제품 특징 소개 랜딩 리뷰',
        symptom: '스크롤할 때 섹션들이 그냥 정적으로 올라가기만 해서 지루해요.',
        script:
          '핵심 그래픽에 Scroll-Linked Progress(스크럽)를 걸어서 스크롤 0→100% 동안 제품이 분해·회전되도록 묶어보면 몰입도가 확 올라갑니다.',
      },
    ],
    antiPatterns: [
      '긴 본문 읽기 구간에 과한 스크롤 연동 변환을 걸면 가독성이 떨어집니다. 비주얼 쇼케이스나 진행 표시기에 집중 적용하세요.',
    ],
    relatedIds: ['sticky-pinning', 'horizontal-scroll-track', 'parallax-depth', 'camera-spline-dolly'],
    techKeywords: [
      { stack: 'CSS Native', keywords: ['animation-timeline: scroll()', 'animation-timeline: view()', 'animation-range'] },
      { stack: 'Motion / GSAP', keywords: ['useScroll()', 'useTransform()', 'ScrollTrigger scrub'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: '네이티브 CSS Scroll-Driven Animation',
      code: `.progress-bar {
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(nearest);
}
@keyframes grow { from { scale: 0 1; } to { scale: 1 1; } }`,
      renderCode: (p) => {
        const pct = Math.round(p.progress ?? 35);
        return `/* 현재 진행률 예시: ${pct}% (rotate: ${Math.round(pct * 1.8)}deg) */
.progress-bar {
  transform-origin: left;
  animation: grow linear both;
  animation-timeline: scroll(nearest);
}
@keyframes grow { from { scale: 0 1; } to { scale: 1 1; } }`;
      },
    },
    params: [
      { key: 'progress', label: '스크롤 진행률', min: 0, max: 100, step: 1, defaultValue: 35, unit: '%' },
    ],
    symptomIds: ['boring-scroll'],
  },
  {
    id: 'sticky-pinning',
    code: 'SR-02',
    nameEn: 'Sticky Pinning Stage',
    nameKo: '고정 무대 연출',
    aliases: ['Scrollytelling Stage', 'Scroll Pinning', '스티키 핀'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll', '3D · Three.js'],
    phases: ['스크롤 (Scroll)'],
    difficulty: '중급',
    demoMode: 'scrub',
    intent: '핵심 비주얼이나 3D 오브젝트를 화면에 고정(Sticky)해 둔 채, 스크롤에 따라 설명 챕터와 상태만 순차 교체하여 영화 같은 스토리텔링을 구현합니다.',
    principle:
      '화면 전체가 계속 위로 지나가면 사용자가 핵심 피사체를 놓칩니다. 무대(Stage)를 고정하고 장면(Chapter 1 → 2 → 3)만 전환하면 한 제품이나 개념을 다각도로 설명하기에 최적이 됩니다.',
    beforeSummary: '이미지 3개와 텍스트 3개가 세로로 길게 나열되어 비교나 서사 흐름이 약합니다.',
    afterSummary: '오른쪽 무대는 고정된 채 왼쪽 챕터 스크롤에 맞춰 피사체의 상태·각도·강조 포인트가 바뀝니다.',
    reviews: [
      {
        context: '제품 스펙 / 아키텍처 소개 섹션 리뷰',
        symptom: '단계별 설명이 세로로 너무 길어지고 그림과 글이 따로 노는 느낌이에요.',
        script:
          'Sticky Pinning 구조를 도입해서 그래픽 무대는 sticky로 고정하고, 스크롤 3단계에 맞춰 하이라이트와 카피만 교체해 봅시다.',
      },
    ],
    antiPatterns: [
      '핀 구간이 지나치게 길면(예: 600vh 이상) "스크롤이 왜 안 내려가지?" 하는 답답함을 줍니다. 챕터당 80~120vh 내외가 적당합니다.',
    ],
    relatedIds: ['scroll-linked-progress', 'horizontal-scroll-track', 'camera-spline-dolly', 'speed-ramping'],
    techKeywords: [
      { stack: 'CSS', keywords: ['position: sticky; top: 0;', 'height: 300vh container'] },
      { stack: 'GSAP / Motion', keywords: ['ScrollTrigger pin: true', 'useScroll target ref'] },
    ],
    codeSnippet: {
      lang: 'css',
      title: 'Sticky Pinning 기본 레이아웃 골격',
      code: `.scrolly-track { height: 300vh; position: relative; }
.scrolly-stage { position: sticky; top: 0; height: 100svh; }`,
      renderCode: (p) => {
        const scroll = Math.round(p.scroll ?? 0);
        const ch = scroll < 34 ? 1 : scroll < 68 ? 2 : 3;
        return `/* 현재 활성 챕터: CH 0${ch} (scroll ${scroll}%) */
.scrolly-track { height: 300vh; position: relative; }
.scrolly-stage { position: sticky; top: 0; height: 100svh; }`;
      },
    },
    params: [
      { key: 'scroll', label: '챕터 스크롤 위치', min: 0, max: 100, step: 1, defaultValue: 0, unit: '%' },
    ],
    symptomIds: ['boring-scroll'],
  },
  {
    id: 'parallax-depth',
    code: 'SR-03',
    nameEn: 'Parallax Depth',
    nameKo: '시차 깊이감',
    aliases: ['Multi-layer Parallax', 'Depth Layers', '패럴랙스'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll'],
    phases: ['스크롤 (Scroll)'],
    difficulty: '기초',
    demoMode: 'scrub',
    intent: '배경(원경)·중경·전경 레이어의 이동 속도를 다르게 설정해 2D 평면 화면에 자연스러운 원근과 입체감을 형성합니다.',
    principle:
      '기차 창밖을 볼 때 먼 산은 천천히, 가까운 전신주는 빠르게 지나가는 운동 시차(Motion Parallax) 원리를 UI 레이어에 적용한 기법입니다.',
    beforeSummary: '모든 요소가 1:1 동일한 속도로 올라가 평면 종이처럼 보입니다.',
    afterSummary: '배경은 0.4배속, 전경 카드는 1.6배속으로 움직여 층위와 공간 깊이가 즉시 살아납니다.',
    reviews: [
      {
        context: '브랜드 스토리 / 갤러리 섹션 리뷰',
        symptom: '이미지랑 텍스트 카드가 겹쳐 있는데 평면적으로 붙어 보여요.',
        script:
          '배경 텍스처는 0.5x, 전경 배지 카드는 1.25x 속도로 움직이는 Parallax Depth를 살짝만 넣어주면 입체감이 확 생깁니다.',
      },
    ],
    antiPatterns: [
      '속도 차이를 과하게 주면 텍스트가 이미지와 겹쳐 읽히지 않거나 어지러워집니다. 반드시 transform(translateY)만 사용해 GPU 합성으로 처리하세요.',
    ],
    relatedIds: ['mouse-parallax-rig', 'scroll-linked-progress', 'depth-of-field-fog'],
    techKeywords: [
      { stack: 'Motion / CSS', keywords: ['useTransform(scrollYProgress, [0,1], [-40, 40])', 'animation-timeline: view()'] },
      { stack: 'Performance', keywords: ['transform: translate3d()', 'prefers-reduced-motion'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '레이어별 시차 속도 분리',
      code: `const bgY = useTransform(progress, [0, 1], [-14, 14]);
const fgY = useTransform(progress, [0, 1], [55, -55]);`,
      renderCode: (p) => {
        const depth = p.depth ?? 1.2;
        const bgRange = Math.round(12 * depth);
        const fgRange = Math.round(46 * depth);
        return `const bgY = useTransform(progress, [0, 1], [-${bgRange}, ${bgRange}]);
const fgY = useTransform(progress, [0, 1], [${fgRange}, -${fgRange}]);`;
      },
    },
    params: [
      { key: 'scroll', label: '스크롤 위치', min: 0, max: 100, step: 1, defaultValue: 50, unit: '%' },
      { key: 'depth', label: '시차 깊이 배율', min: 0.2, max: 2, step: 0.1, defaultValue: 1.2, unit: 'x' },
    ],
    symptomIds: ['boring-scroll', 'lacks-3d-depth'],
  },
  {
    id: 'speed-ramping',
    code: 'SR-04',
    nameEn: 'Speed Ramping & Pacing',
    nameKo: '완급 조절 · 페이싱',
    aliases: ['Time Remapping', 'Hold & Burst', '스피드 램핑'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll', '3D · Three.js'],
    phases: ['스크롤 (Scroll)', '전환 (Transition)'],
    difficulty: '중급',
    demoMode: 'replay',
    intent: '전 구간을 일정한 속도로 흘려보내지 않고, 전환 구간은 빠르게 치고 나가고 핵심 메시지 구간에서는 잠시 머무르는(Hold) 리듬 곡선을 설계합니다.',
    principle:
      '영상 편집의 스피드 램핑과 같은 원리입니다. 빠른 가속(Burst) 뒤에 갑작스런 감속(Slow-mo / Hold)이 오면 대비 효과로 인해 사용자의 시선이 핵심 순간에 강하게 꽂힙니다.',
    beforeSummary: '처음부터 끝까지 똑같은 속도로 지나가 강조점과 여운이 없습니다.',
    afterSummary: '빠르게 진입 → 핵심 지점에서 슬로우 홀드 → 경쾌하게 이탈하는 영화적 완급이 생깁니다.',
    reviews: [
      {
        context: '오프닝 시퀀스 / 3D 카메라 전환 리뷰',
        symptom: '인트로 애니메이션이 전체적으로 단조롭고 어디가 하이라이트인지 모르겠어요.',
        script:
          '등속 이동 대신 Speed Ramping을 넣어 보죠. 초반 25%는 빠르게 줌인하고, 로고가 정면에 서는 중앙 50% 구간을 천천히 홀드한 뒤 빠르게 넘기는 겁니다.',
      },
    ],
    antiPatterns: [
      '모든 구간에 홀드를 길게 넣으면 전체 시퀀스가 늘어집니다. 하이라이트 1~2곳에만 명확한 대비를 주세요.',
    ],
    relatedIds: ['easing-curve', 'camera-spline-dolly', 'sticky-pinning'],
    techKeywords: [
      { stack: 'CSS / JS', keywords: ['non-linear keyframe stops', 'GSAP SlowMo ease', 'cubic-bezier(0.85, 0, 0.15, 1)'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '핵심 구간에서 느려지는 타임 리매핑 키프레임',
      code: `<motion.div
  animate={{ x: [0, 110, 140, 260] }}
  transition={{ duration: 1.8, times: [0, 0.22, 0.78, 1], ease: ['easeOut', 'linear', 'easeIn'] }}
/>`,
      renderCode: (p) => {
        const hold = (p.holdRatio ?? 55) / 100;
        const t1 = ((1 - hold) / 2).toFixed(2);
        const t2 = (1 - (1 - hold) / 2).toFixed(2);
        const sec = ((p.duration ?? 1800) / 1000).toFixed(1);
        return `<motion.div
  animate={{ x: [0, 110, 145, 260] }}
  transition={{
    duration: ${sec},
    times: [0, ${t1}, ${t2}, 1],
    ease: ['easeOut', 'linear', 'easeIn'],
  }}
/>`;
      },
    },
    params: [
      { key: 'holdRatio', label: '중앙 홀드 비중', min: 15, max: 75, step: 5, defaultValue: 55, unit: '%' },
      { key: 'duration', label: '시퀀스 길이', min: 1000, max: 3000, step: 200, defaultValue: 1800, unit: 'ms' },
    ],
    symptomIds: ['boring-scroll', 'robotic-motion'],
  },
  {
    id: 'kinetic-typography',
    code: 'SR-05',
    nameEn: 'Kinetic Typography',
    nameKo: '키네틱 타이포그래피',
    aliases: ['Variable Font Motion', 'Split-Char Reveal', '움직이는 타이포'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll'],
    phases: ['진입 (Enter)', '스크롤 (Scroll)'],
    difficulty: '중급',
    demoMode: 'replay',
    intent: '텍스트를 정적인 글자가 아니라 시각적 오브젝트로 다루어, 글자 단위 시차·기울기·자간·굵기 변화로 메시지의 감정과 리듬을 전달합니다.',
    principle:
      '이미지나 3D 모델 없이도 타이포그래피의 리듬·속도·비율 변화만으로 강한 브랜드 인상과 영상 타이틀 시퀀스 같은 집중력을 만들 수 있습니다.',
    beforeSummary: '큰 제목이 정적으로 서 있거나 통째로 페이드인되어 임팩트가 부족합니다.',
    afterSummary: '글자/단어 단위로 리듬감 있게 올라오고 자간·기울기가 반응해 포스터 같은 에너지를 냅니다.',
    reviews: [
      {
        context: '히어로 섹션 / 챕터 타이틀 리뷰',
        symptom: '비주얼 에셋이 적은 페이지라 첫 화면이 너무 텅 비어 보여요.',
        script:
          '강한 헤드라인에 글자 단위 Mask + Stagger와 미세한 자간 수렴을 결합한 Kinetic Typography를 적용하면 텍스트 자체가 메인 비주얼이 됩니다.',
      },
    ],
    antiPatterns: [
      '본문(Paragraph)에 글자 단위 애니메이션을 쓰면 가독성을 해치고 DOM 노드가 폭증합니다. 짧은 헤드라인(1~6단어)에만 사용하세요.',
    ],
    relatedIds: ['mask-clip-reveal', 'stagger-choreography', 'velocity-skew-stretch'],
    techKeywords: [
      { stack: 'CSS', keywords: ['font-variation-settings', 'letter-spacing', 'skewY'] },
      { stack: 'JS / Motion', keywords: ['SplitText (chars / words)', 'staggered mask'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '글자 단위 분할 키네틱 리빌',
      code: `{text.split('').map((char, i) => (
  <span key={i} className="inline-block overflow-hidden">
    <motion.span
      initial={{ y: '120%', skewY: 8 }}
      animate={{ y: '0%', skewY: 0 }}
      transition={{ delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
    >{char}</motion.span>
  </span>
))}`,
      renderCode: (p) => `{text.split('').map((char, i) => (
  <span key={i} className="inline-block overflow-hidden">
    <motion.span
      initial={{ y: '120%', skewY: ${Math.round(p.skew ?? 8)} }}
      animate={{ y: '0%', skewY: 0 }}
      transition={{ delay: i * ${((p.charDelay ?? 40) / 1000).toFixed(3)}, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
    >{char}</motion.span>
  </span>
))}`,
    },
    params: [
      { key: 'charDelay', label: '글자 간 시차', min: 15, max: 90, step: 5, defaultValue: 40, unit: 'ms' },
      { key: 'skew', label: '진입 기울기', min: 0, max: 16, step: 2, defaultValue: 8, unit: 'deg' },
    ],
    symptomIds: ['cluttered-entrance', 'boring-scroll'],
  },
  {
    id: 'horizontal-scroll-track',
    code: 'SR-06',
    nameEn: 'Horizontal Scroll Track',
    nameKo: '가로 스크롤 트랙',
    aliases: ['Vertical-to-Horizontal Scrub', 'Sideways Gallery', '가로 쇼케이스'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll'],
    phases: ['스크롤 (Scroll)'],
    difficulty: '중급',
    demoMode: 'scrub',
    intent: '세로 스크롤 진행률을 고정된(Sticky) 트랙의 수평 이동(`translateX`)으로 전환해, 긴 페이지 중간에 갤러리·타임라인 같은 신선한 방향 전환 리듬을 줍니다.',
    principle:
      '계속 아래로만 흐르던 시선 축이 특정 섹션에서 좌→우로 전환되면 지루함이 깨지고 전시장을 걸어가는 듯한 몰입감이 형성됩니다.',
    beforeSummary: '갤러리 카드가 세로로 길게 쌓이거나 잘린 채 정적으로 놓여 있어 탐색 리듬이 단조롭습니다.',
    afterSummary: '세로 스크롤을 내릴수록 가로 카드 트랙이 부드럽게 흐르며 중앙 카드에 시선이 집중됩니다.',
    reviews: [
      {
        context: '포트폴리오 케이스 스터디 / 히스토리 타임라인 리뷰',
        symptom: '프로젝트 카드가 세로로 너무 길게 이어져서 중간에 이탈할 것 같아요.',
        script:
          'Sticky 컨테이너 안에서 세로 스크롤을 translateX로 매핑하는 Horizontal Scroll Track으로 바꾸면 공간 밀도와 리듬이 확 살아납니다.',
      },
    ],
    antiPatterns: [
      '모바일 좁은 화면에서는 강제 가로 스크롤 매핑보다 네이티브 `overflow-x: auto` + `scroll-snap-type`으로 전환하는 편이 훨씬 쾌적합니다.',
      '총 가로 이동량과 세로 스크롤 높이(vh)의 비율이 너무 크면 스크롤이 답답하게 느껴집니다.',
    ],
    relatedIds: ['sticky-pinning', 'scroll-linked-progress', 'velocity-skew-stretch'],
    techKeywords: [
      { stack: 'Motion / GSAP', keywords: ['useScroll + useTransform(p, [0,1], ["0%", "-65%"])', 'ScrollTrigger pin'] },
      { stack: 'CSS', keywords: ['position: sticky', 'overflow: clip', 'scroll-snap-type (mobile fallback)'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '세로 스크롤 진행률을 가로 트랙 이동으로 매핑',
      code: `const { scrollYProgress } = useScroll({ target: trackRef });
const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);

<div ref={trackRef} className="h-[300vh]">
  <div className="sticky top-0 h-screen overflow-hidden flex items-center">
    <motion.div style={{ x }} className="flex gap-6">{cards}</motion.div>
  </div>
</div>`,
      renderCode: (p) => {
        const pct = Math.round(p.progress ?? 20);
        const shift = (pct * 0.66).toFixed(1);
        return `/* 현재 진행률 ${pct}% → translateX(-${shift}%) */
const { scrollYProgress } = useScroll({ target: trackRef });
const x = useTransform(scrollYProgress, [0, 1], ['0%', '-66%']);

<motion.div style={{ x }} className="flex gap-6">
  {cards}
</motion.div>`;
      },
    },
    params: [
      { key: 'progress', label: '세로 스크롤 진행률', min: 0, max: 100, step: 1, defaultValue: 20, unit: '%' },
    ],
    symptomIds: ['boring-scroll'],
  },
  {
    id: 'velocity-skew-stretch',
    code: 'SR-07',
    nameEn: 'Velocity Skew & Stretch',
    nameKo: '스크롤 속도 왜곡',
    aliases: ['Scroll Velocity Deformation', 'Kinetic List Skew', '벨로시티 스큐'],
    category: 'scroll-rhythm',
    domains: ['Web UI', 'Scroll'],
    phases: ['스크롤 (Scroll)', '상호작용 (Interact)'],
    difficulty: '중급',
    demoMode: 'interactive',
    intent: '스크롤이나 드래그의 순간 속도(Velocity)에 비례해 카드나 이미지가 미세하게 기울어졌다가(skewY), 멈추는 순간 스프링으로 제자리에 복원되는 역동적 감각을 부여합니다.',
    principle:
      '빠르게 달리는 물체가 공기 저항이나 관성으로 살짝 눕는 물리 현상을 차용했습니다. 정적인 스크롤 목록에 "내가 미는 힘"이 즉각 반영되어 인터페이스가 살아 움직이는 느낌을 줍니다.',
    beforeSummary: '아무리 빠르게 스크롤해도 카드들이 딱딱한 격자 그대로 지나가 속도감이 없습니다.',
    afterSummary: '스크롤 속도에 맞춰 카드가 미세하게 기울어지고, 멈추면 탄성 있게 바로 서며 감각적인 질감을 냅니다.',
    reviews: [
      {
        context: '룩북 / 크리에이티브 아카이브 피드 리뷰',
        symptom: '이미지 그리드 스크롤이 너무 정적이라 에디토리얼한 생동감이 부족해요.',
        script:
          'useVelocity(scrollY)를 최대 ±8deg 정도로 클램프해서 skewY에 스프링 연결하는 Velocity Skew를 얹어보면 스크롤 손맛이 확 달라집니다.',
      },
    ],
    antiPatterns: [
      '기울기 최대치(clamp)를 제한하지 않으면 트랙패드 고속 스크롤 시 카드가 45도 이상 꺾여 깨져 보입니다. 반드시 ±6~12deg 이내로 제한하세요.',
      '긴 본문 텍스트 위주 페이지에는 가독성을 해치므로 이미지·비주얼 카드 중심으로만 사용하세요.',
    ],
    relatedIds: ['inertia-momentum-decay', 'horizontal-scroll-track', 'kinetic-typography'],
    techKeywords: [
      { stack: 'Motion', keywords: ['useVelocity(scrollY)', 'useSpring', 'useTransform(vel, [-1500, 1500], [-8, 8])'] },
      { stack: 'CSS', keywords: ['transform: skewY()', 'will-change: transform'] },
    ],
    codeSnippet: {
      lang: 'tsx',
      title: '스크롤 속도를 클램프된 skewY 스프링으로 변환',
      code: `const scrollVelocity = useVelocity(scrollY);
const smoothVelocity = useSpring(scrollVelocity, { stiffness: 220, damping: 28 });
const skewY = useTransform(smoothVelocity, [-1200, 1200], [-9, 9]);`,
      renderCode: (p) => {
        const skew = Math.round(p.maxSkew ?? 9);
        const rec = Math.round(p.recovery ?? 220);
        return `const scrollVelocity = useVelocity(scrollY);
const smoothVelocity = useSpring(scrollVelocity, { stiffness: ${rec}, damping: 26 });
const skewY = useTransform(smoothVelocity, [-1200, 1200], [-${skew}, ${skew}]);`;
      },
    },
    params: [
      { key: 'maxSkew', label: '최대 기울기 (Skew)', min: 2, max: 16, step: 1, defaultValue: 9, unit: 'deg' },
      { key: 'recovery', label: '복원 탄력', min: 120, max: 360, step: 20, defaultValue: 220 },
    ],
    symptomIds: ['boring-scroll', 'stiff-gesture-scroll'],
  },

  // =========================================================================
  // 5. 3D, CAMERA & SPATIAL (SP-01 ~ SP-07) — REAL THREE.JS DEMOS
  // =========================================================================
  {
    id: 'camera-spline-dolly',
    code: 'SP-01',
    nameEn: 'Camera Rail & Spline Dolly',
    nameKo: '카메라 레일 · 돌리 이동',
    aliases: ['Spline Camera Path', 'Cinematic Dolly', '3D 카메라 동선'],
    category: 'spatial-3d',
    domains: ['3D · Three.js', 'Scroll'],
    phases: ['스크롤 (Scroll)', '전환 (Transition)'],
    difficulty: '심화',
    demoMode: '3d',
    intent: '3D 공간에 보이지 않는 곡선 레일(Catmull-Rom Spline)을 깔고, 카메라가 피사체를 주시(LookAt)하며 부드럽게 유영하도록 연출합니다.',
    principle:
      '영화 촬영의 돌리(Dolly)와 크레인 샷을 웹 3D에 그대로 옮긴 기법입니다. 오브젝트를 제자리에서 돌리기만 하는 것보다, 카메라 자체가 공간 곡선을 따라 접근·선회하면 훨씬 큰 스케일감과 현장감이 생깁니다.',
    beforeSummary: '카메라가 고정된 채 오브젝트만 제자리에서 빙글빙글 돌아 3D 뷰어처럼 보입니다.',
    afterSummary: '카메라가 곡선 레일을 따라 줌인·선회하며 피사체를 입체적으로 탐험하는 시네마틱 샷이 됩니다.',
    reviews: [
      {
        context: 'Three.js 제품 쇼케이스 / 공간 투어 리뷰',
        symptom: '3D 모델을 올렸는데 그냥 모델링 뷰어 같고 영상 같은 연출감이 안 나요.',
        script:
          '오브젝트 자전을 멈추고, CatmullRomCurve3 기반의 Camera Spline Dolly를 깔아서 스크롤에 따라 정면 → 측면 클로즈업 → 탑뷰로 카메라를 이동시켜 보죠.',
      },
    ],
    antiPatterns: [
      '카메라가 급격히 회전하거나 LookAt 타겟이 순간이동하면 멀미가 납니다. 현재 위치와 목표 위치를 매 프레임 lerp/damp로 부드럽게 보간하세요.',
    ],
    relatedIds: ['orbit-hotspot-framing', 'sticky-pinning', 'scroll-linked-progress', 'depth-of-field-fog'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['THREE.CatmullRomCurve3', 'curve.getPointAt(t)', 'camera.lookAt()', 'FOV dolly'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: 'Three.js 스플라인 경로 카메라 이동',
      code: `const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.6, 5.4),
  new THREE.Vector3(3.4, 1.2, 2.6),
  new THREE.Vector3(-3.0, 0.4, 2.2),
]);
camera.fov = 44;
camera.position.lerp(curve.getPointAt(0.25), 0.08);
camera.lookAt(0, 0, 0);`,
      renderCode: (p) => `const curve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.6, 5.4),
  new THREE.Vector3(3.4, 1.2, 2.6),
  new THREE.Vector3(-3.0, 0.4, 2.2),
]);
camera.fov = ${Math.round(p.fov ?? 44)};
camera.updateProjectionMatrix();
camera.position.lerp(curve.getPointAt(${((p.progress ?? 25) / 100).toFixed(2)}), 0.08);
camera.lookAt(0, 0, 0);`,
    },
    params: [
      { key: 'progress', label: '레일 진행률 (t)', min: 0, max: 100, step: 1, defaultValue: 25, unit: '%' },
      { key: 'fov', label: '렌즈 화각 (FOV)', min: 28, max: 75, step: 1, defaultValue: 44, unit: 'deg' },
    ],
    symptomIds: ['lacks-3d-depth', 'boring-scroll'],
  },
  {
    id: 'mouse-parallax-rig',
    code: 'SP-02',
    nameEn: 'Mouse Parallax Camera Rig',
    nameKo: '마우스 연동 시점 기울기',
    aliases: ['Pointer Camera Rig', 'Gyro Tilt', '인터랙티브 시점'],
    category: 'spatial-3d',
    domains: ['3D · Three.js', 'Web UI'],
    phases: ['상호작용 (Interact)', '상시 (Ambient)'],
    difficulty: '기초',
    demoMode: '3d',
    intent: '포인터(또는 모바일 자이로) 위치에 따라 3D 카메라나 씬 전체가 미세하게 기울어지며 감쇠 추적(Damping)해, 화면 너머에 실제 공간이 있는 듯한 입체감을 줍니다.',
    principle:
      '마우스를 움직일 때 즉각 1:1로 붙지 않고 약간의 관성(lerp 0.05~0.08)으로 부드럽게 따라오면, 사용자는 화면이 정적 영상이 아니라 "지금 나와 상호작용하는 살아 있는 3D 공간"임을 즉시 체감합니다.',
    beforeSummary: '마우스를 움직여도 3D 씬이 반응하지 않아 미리 렌더링된 동영상처럼 느껴집니다.',
    afterSummary: '커서 이동에 맞춰 시점이 부드럽게 선회하며 전경·배경 오브젝트 간 입체 시차가 즉각 드러납니다.',
    reviews: [
      {
        context: '3D 히어로 배너 리뷰',
        symptom: 'Three.js로 멋있게 만들었는데 그냥 mp4 영상 틀어놓은 거랑 차이를 모르겠어요.',
        script:
          '마우스 좌표를 정규화(-1~1)해서 카메라 위치에 lerp 0.06으로 연결하는 Mouse Parallax Rig를 붙이면 실시간 3D만의 살아 있는 손맛이 바로 전달됩니다.',
      },
    ],
    antiPatterns: [
      '회전 각도를 너무 크게 잡으면(±30° 이상) 텍스트나 핵심 오브젝트가 화면 밖으로 잘리고 어지럽습니다. ±6~14° 정도의 절제된 시점 변화가 고급스럽습니다.',
    ],
    relatedIds: ['parallax-depth', 'magnetic-pull', 'orbit-hotspot-framing'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['pointer NDC (-1..1)', 'THREE.MathUtils.lerp', 'damp'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '감쇠 추적(Lerp) 기반 마우스 카메라 리그',
      code: `camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 1.6, 0.07);
camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 1.6 * 0.65, 0.07);
camera.lookAt(0, 0, 0);`,
      renderCode: (p) => {
        const intensity = (p.intensity ?? 1.6).toFixed(1);
        const damp = (p.damping ?? 0.07).toFixed(2);
        return `camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * ${intensity}, ${damp});
camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * ${intensity} * 0.65, ${damp});
camera.lookAt(0, 0, 0);`;
      },
    },
    params: [
      { key: 'intensity', label: '시점 반응 강도', min: 0.4, max: 3.0, step: 0.2, defaultValue: 1.6 },
      { key: 'damping', label: '추적 부드러움', min: 0.02, max: 0.2, step: 0.02, defaultValue: 0.07 },
    ],
    symptomIds: ['lacks-3d-depth', 'flat-interaction'],
  },
  {
    id: 'depth-of-field-fog',
    code: 'SP-03',
    nameEn: 'Depth of Field & Atmospheric Fog',
    nameKo: '피사계 심도와 공간 안개',
    aliases: ['Atmospheric Perspective', 'FogExp2', 'Bokeh Depth'],
    category: 'spatial-3d',
    domains: ['3D · Three.js'],
    phases: ['상시 (Ambient)', '전환 (Transition)'],
    difficulty: '중급',
    demoMode: '3d',
    intent: '원경 오브젝트를 배경색 안개(Fog)로 부드럽게 녹여내고 초점 거리에 따라 대비를 분리해, 무한한 공간감과 피사체 집중도를 동시에 확보합니다.',
    principle:
      '현실의 대기는 먼 물체의 대비를 낮추고, 카메라 렌즈는 초점 밖을 흐립니다. 3D 씬에서 배경과 같은 색의 Fog만 깔아도 오브젝트들이 허공에 둥둥 떠 보이는 CG 티가 사라지고 시네마틱한 공기감이 생깁니다.',
    beforeSummary: '멀리 있는 오브젝트도 똑같이 선명해서 씬 끝이 잘려 보이고 공간 깊이가 평면적으로 느껴집니다.',
    afterSummary: '거리에 따라 배경으로 자연스럽게 녹아드는 대기 원근감이 생겨 중앙 피사체에 시선이 모입니다.',
    reviews: [
      {
        context: '3D 배경 / 파티클 공간 리뷰',
        symptom: 'Three.js 씬이 너무 쨍하고 CG 티가 많이 나요. 깊이감이 부족합니다.',
        script:
          '배경색과 동일한 FogExp2를 추가하고, 전경·원경 오브젝트 배치를 늘려서 Atmospheric Fog로 거리감을 분리해 보죠.',
      },
    ],
    antiPatterns: [
      '안개 색상과 캔버스 배경색이 다르면 멀어지는 오브젝트가 부자연스러운 색으로 뜹니다. 반드시 scene.background와 fog 색상을 일치시키세요.',
    ],
    relatedIds: ['focus-dimming', 'particle-flow-field', 'camera-spline-dolly', 'rim-light-specular'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['THREE.FogExp2', 'THREE.Fog', 'BokehPass / DepthOfField'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '배경과 일치시킨 지수 안개(FogExp2)로 공간 분리',
      code: `const bg = new THREE.Color('#070a12');
scene.background = bg;
scene.fog = new THREE.FogExp2(bg, 0.14);`,
      renderCode: (p) => `const bg = new THREE.Color('#070a12');
scene.background = bg;
const fog = new THREE.FogExp2(bg, ${(p.fogDensity ?? 0.14).toFixed(2)});
scene.fog = fog;
// Focus hero Z: ${(p.focusZ ?? 0).toFixed(1)}`,
    },
    params: [
      { key: 'fogDensity', label: '안개 밀도', min: 0.02, max: 0.3, step: 0.02, defaultValue: 0.14 },
      { key: 'focusZ', label: '초점 거리', min: -3, max: 3, step: 0.5, defaultValue: 0 },
    ],
    symptomIds: ['lacks-3d-depth'],
  },
  {
    id: 'rim-light-specular',
    code: 'SP-04',
    nameEn: 'Rim Light & Specular Sweep',
    nameKo: '림 라이트와 광택 스윕',
    aliases: ['Fresnel Edge Glow', 'Backlight Silhouette', '광택 스윕'],
    category: 'spatial-3d',
    domains: ['3D · Three.js', 'Web UI'],
    phases: ['상시 (Ambient)', '상호작용 (Interact)'],
    difficulty: '중급',
    demoMode: '3d',
    intent: '어두운 배경과 3D 오브젝트의 경계를 뒤쪽 윤곽 조명(Rim Light)으로 분리하고, 움직이는 광원(Specular Sweep)으로 금속·유리 같은 고급 재질감을 드러냅니다.',
    principle:
      '영화 조명(3-Point Lighting)에서 백라이트는 피사체를 배경에서 떼어내는 핵심 장치입니다. 빛이 오브젝트 곡면을 천천히 스쳐 지나가면 정지된 모델도 입체 형태와 재질이 극적으로 읽힙니다.',
    beforeSummary: '단일 정면 조명만 있어 오브젝트 윤곽이 어두운 배경에 묻히고 플라스틱처럼 납작합니다.',
    afterSummary: '후면 시안/마젠타 림 라이트가 실루엣을 또렷하게 살리고, 스윕 광원이 곡면을 훑어 고급 질감을 냅니다.',
    reviews: [
      {
        context: '다크모드 3D 오브젝트 / 프리미엄 카드 리뷰',
        symptom: '다크 배경에 어두운 3D 모델을 올렸더니 경계가 안 보이고 답답해요.',
        script:
          '피사체 뒤쪽 대각선에 강한 Rim Light를 배치해 실루엣을 떼어내고, 표면을 천천히 훑는 Specular Sweep 조명을 추가해 보죠.',
      },
    ],
    antiPatterns: [
      '조명을 사방에서 균일하게 비추면 그림자와 대비가 사라져 오히려 2D처럼 평면화됩니다. 어두운 면(Shadow side)을 남겨야 입체감이 삽니다.',
    ],
    relatedIds: ['depth-of-field-fog', 'orbit-hotspot-framing', 'shader-distortion'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['DirectionalLight (Rim)', 'MeshPhysicalMaterial (clearcoat, roughness)', 'Fresnel shader'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '3점 조명 + 움직이는 스윕 광원',
      code: `const rimLight = new THREE.DirectionalLight('#38bdf8', 3.5);
rimLight.position.set(-4, 3, -5);
material.roughness = 0.20;
sweepLight.position.x = Math.sin(t) * 3.8;`,
      renderCode: (p) => `const rimLight = new THREE.DirectionalLight('#38bdf8', ${(p.rimIntensity ?? 3.5).toFixed(1)});
rimLight.position.set(-4, 2.5, -4);
material.roughness = ${(p.roughness ?? 0.2).toFixed(2)};
sweepLight.position.x = Math.sin(t * 1.4) * 3.8;`,
    },
    params: [
      { key: 'rimIntensity', label: '림 라이트 강도', min: 0.5, max: 6, step: 0.5, defaultValue: 3.5 },
      { key: 'roughness', label: '표면 거칠기', min: 0.05, max: 0.8, step: 0.05, defaultValue: 0.2 },
    ],
    symptomIds: ['lacks-3d-depth'],
  },
  {
    id: 'shader-distortion',
    code: 'SP-05',
    nameEn: 'Shader Distortion & Liquid Transition',
    nameKo: '셰이더 왜곡 · 물결 전환',
    aliases: ['GLSL Displacement', 'Liquid Hover / Wipe', 'RGB Shift Transition'],
    category: 'spatial-3d',
    domains: ['3D · Three.js', 'Web UI'],
    phases: ['전환 (Transition)', '상호작용 (Interact)'],
    difficulty: '심화',
    demoMode: '3d',
    intent: 'CSS만으로 구현하기 어려운 픽셀 단위 굴절·파동·색수차(RGB Shift)를 WebGL 프래그먼트 셰이더로 구현해 시그니처 몰입감을 만듭니다.',
    principle:
      'UV 좌표를 사인파나 노이즈(Simplex/Perlin)로 왜곡하고 전환 진행률(uProgress)에 따라 RGB 채널을 미세하게 어긋나게 하면, 이미지나 장면이 액체처럼 흐르며 교체되는 강렬한 시각적 시그니처가 완성됩니다.',
    beforeSummary: '이미지나 장면이 단순 크로스페이드로만 바뀌어 일반적인 웹사이트와 차별점이 없습니다.',
    afterSummary: '전환 순간 물결 굴절과 미세한 색수차가 스쳐 지나가며 WebGL만의 감각적인 텍스처를 만듭니다.',
    reviews: [
      {
        context: '크리에이티브 포트폴리오 / 전시 웹 리뷰',
        symptom: '프로젝트 슬라이더 전환이 너무 평범한데 시그니처 느낌을 줄 수 있을까요?',
        script:
          '슬라이드 교체 순간에만 uProgress에 맞춰 파동과 미세한 RGB Shift가 들어가는 Shader Distortion Transition을 얹으면 확 차별화됩니다.',
      },
    ],
    antiPatterns: [
      '가만히 있는 상태에서도 왜곡이 계속 심하면 텍스트/이미지 식별을 방해하고 GPU 배터리를 소모합니다. 전환·호버 순간에만 0→1→0으로 짧게 쓰세요.',
    ],
    relatedIds: ['rim-light-specular', 'particle-flow-field', 'mask-clip-reveal'],
    techKeywords: [
      { stack: 'Three.js / GLSL', keywords: ['THREE.ShaderMaterial', 'uTime / uProgress uniforms', 'UV displacement', 'Chromatic Aberration'] },
    ],
    codeSnippet: {
      lang: 'glsl',
      title: 'GLSL 프래그먼트 셰이더 파동 + 색수차 핵심',
      code: `float wave = sin(vUv.y * 14.0 + uTime * 3.2) * 0.018 * 1.0;
vec2 uvR = vUv + vec2(wave + 0.015, 0.0);
vec2 uvB = vUv + vec2(wave - 0.015, 0.0);`,
      renderCode: (p) => `float wave = sin(vUv.y * 14.0 + uTime * 3.2) * 0.018 * ${(p.strength ?? 1.0).toFixed(1)};
vec2 uvR = vUv + vec2(wave + ${(p.rgbShift ?? 0.015).toFixed(3)}, 0.0);
vec2 uvB = vUv + vec2(wave - ${(p.rgbShift ?? 0.015).toFixed(3)}, 0.0);`,
    },
    params: [
      { key: 'strength', label: '파동 왜곡 강도', min: 0.1, max: 2.0, step: 0.1, defaultValue: 1.0 },
      { key: 'rgbShift', label: '색수차 (RGB)', min: 0, max: 0.04, step: 0.005, defaultValue: 0.015 },
    ],
    symptomIds: ['lacks-3d-depth', 'abrupt-transition'],
  },
  {
    id: 'orbit-hotspot-framing',
    code: 'SP-06',
    nameEn: 'Orbit & Hotspot Framing',
    nameKo: '핫스팟 카메라 포커싱',
    aliases: ['3D Annotation Focus', 'Camera Target Lerp', '부위별 클로즈업'],
    category: 'spatial-3d',
    domains: ['3D · Three.js', 'Web UI'],
    phases: ['전환 (Transition)', '상호작용 (Interact)'],
    difficulty: '중급',
    demoMode: '3d',
    intent: '3D 제품이나 공간의 특정 포인트(핫스팟)를 선택했을 때, 카메라 위치와 주시점(LookAt Target)을 함께 보간하여 해당 부위를 부드럽게 클로즈업합니다.',
    principle:
      '카메라 위치만 이동하고 LookAt을 즉시 바꾸면 화면이 뚝 끊겨 보입니다. `camera.position`과 별도의 `currentTarget` 벡터를 동시에 감쇠 보간하면 전문 카메라 감독이 초점을 옮겨 잡는 듯한 공간 연속성이 생깁니다.',
    beforeSummary: '핫스팟을 누르면 시점이 순간이동해 방금 보던 부위와의 위치 관계를 잃어버립니다.',
    afterSummary: '카메라와 시선 타겟이 곡선을 그리듯 부드럽게 선회하며 선택한 파츠를 정확히 프레이밍합니다.',
    reviews: [
      {
        context: '3D 제품 스펙 뷰어 / 건축 투어 리뷰',
        symptom: '스펙 탭을 누를 때마다 3D 뷰가 뚝뚝 끊겨서 어느 부위를 확대했는지 헷갈려요.',
        script:
          '각 핫스팟에 position과 lookAt 타겟을 정의하고 둘 다 프레임당 damp/lerp로 이어주는 Orbit Hotspot Framing을 적용해 보죠.',
      },
    ],
    antiPatterns: [
      '사용자가 직접 OrbitControls로 드래그를 시작했는데도 카메라 보간이 계속 덮어쓰면 조작권을 뺏기는 불쾌감이 생깁니다. 사용자 입력 즉시 자동 포커싱을 해제하세요.',
    ],
    relatedIds: ['camera-spline-dolly', 'mouse-parallax-rig', 'rim-light-specular'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['camera.position.lerp()', 'lookAt target Vector3 lerp', 'OrbitControls target'] },
      { stack: 'UX', keywords: ['3D Hotspot Annotations', 'interruptible camera focus'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: '카메라 위치와 LookAt 타겟 동시 감쇠 포커싱',
      code: `camera.position.lerp(activeSpot.camPos, 0.08);
currentTarget.lerp(activeSpot.lookAt, 0.08);
camera.lookAt(currentTarget);`,
      renderCode: (p) => `const damp = ${(p.damping ?? 0.08).toFixed(2)};
camera.fov = ${Math.round(p.fov ?? 42)};
camera.updateProjectionMatrix();
camera.position.lerp(activeSpot.camPos, damp);
currentTarget.lerp(activeSpot.lookAt, damp);
camera.lookAt(currentTarget);`,
    },
    params: [
      { key: 'damping', label: '카메라 추적 속도', min: 0.03, max: 0.18, step: 0.01, defaultValue: 0.08 },
      { key: 'fov', label: '렌즈 화각 (FOV)', min: 30, max: 65, step: 1, defaultValue: 42, unit: 'deg' },
    ],
    symptomIds: ['lacks-3d-depth', 'abrupt-transition'],
  },
  {
    id: 'particle-flow-field',
    code: 'SP-07',
    nameEn: 'Particle & Flow Field',
    nameKo: '공간 파티클 · 플로우 필드',
    aliases: ['3D Point Cloud', 'Interactive Nebula', '부유 입자 필드'],
    category: 'spatial-3d',
    domains: ['3D · Three.js'],
    phases: ['상시 (Ambient)', '상호작용 (Interact)'],
    difficulty: '심화',
    demoMode: '3d',
    intent: '수백~수천 개의 입자(Points)가 3D 파동장 속에서 유기적으로 흐르고 포인터 주변에서 미세하게 밀려나며 반응해, 살아 숨 쉬는 공간적 배경과 데이터 분위기를 연출합니다.',
    principle:
      '개별 DOM 요소 대신 GPU 버퍼(`BufferGeometry` + `THREE.Points`)로 수백 개의 입자를 한 번의 드로우 콜로 렌더링하고, 사인/노이즈 파동과 포인터 반발력을 더하면 가볍고도 밀도 높은 공간감을 만듭니다.',
    beforeSummary: '점들이 3D 격자에 고정되어 움직임과 반응이 없어 평면 도트 배경처럼 보입니다.',
    afterSummary: '입자들이 파동장 위를 유영하고 커서를 따라 잔물결처럼 갈라지며 깊이감 있는 공간 분위기를 만듭니다.',
    reviews: [
      {
        context: 'AI / 데이터 플랫폼 히어로 배경 리뷰',
        symptom: '단색 그라데이션 배경이라 기술 브랜드다운 깊이감과 현장감이 부족해요.',
        script:
          'THREE.Points 기반의 Particle Flow Field를 낮은 투명도로 깔고 커서 주변만 미세하게 밀어내는 인터랙션을 넣으면 세련된 공간감이 살아납니다.',
      },
    ],
    antiPatterns: [
      '입자 대비가 너무 강하거나 움직임이 빠르면 위에 얹힌 히어로 텍스트 가독성을 해칩니다. 배경 파티클은 낮은 명도와 느린 호흡 속도를 유지하세요.',
      '반드시 일시정지 컨트롤과 prefers-reduced-motion 정지 옵션을 제공해야 합니다.',
    ],
    relatedIds: ['depth-of-field-fog', 'shader-distortion', 'mouse-parallax-rig'],
    techKeywords: [
      { stack: 'Three.js', keywords: ['THREE.Points', 'THREE.BufferGeometry', 'PointsMaterial', 'AdditiveBlending'] },
      { stack: 'Math', keywords: ['3D sine wave field', 'pointer radial repulsion'] },
    ],
    codeSnippet: {
      lang: 'ts',
      title: 'BufferGeometry 파티클 파동장 + 포인터 반발 업데이트',
      code: `for (let i = 0; i < count; i++) {
  const wave = Math.sin(baseX * 0.9 + t * 0.8) * Math.cos(baseZ * 0.9 + t * 0.6) * 0.45;
  pos.setY(i, baseY + wave + pointerRepel);
}
pos.needsUpdate = true;`,
      renderCode: (p) => `const speed = ${(p.flowSpeed ?? 0.8).toFixed(1)};
const repel = ${(p.repelRadius ?? 1.0).toFixed(1)};
for (let i = 0; i < count; i++) {
  const wave = Math.sin(baseX * 0.9 + t * speed) * Math.cos(baseZ * 0.9 + t * speed * 0.75) * 0.48;
  const dist = Math.hypot(baseX - pointerWorld.x, baseZ - pointerWorld.z);
  const push = Math.max(0, 1 - dist / (1.8 * repel)) * 0.65 * repel;
  pos.setY(i, baseY + wave + push);
}
pos.needsUpdate = true;`,
    },
    params: [
      { key: 'flowSpeed', label: '파동 유동 속도', min: 0.2, max: 2.0, step: 0.1, defaultValue: 0.8, unit: 'x' },
      { key: 'repelRadius', label: '포인터 반발 강도', min: 0.3, max: 2.0, step: 0.1, defaultValue: 1.0, unit: 'x' },
    ],
    symptomIds: ['lacks-3d-depth'],
  },
];
