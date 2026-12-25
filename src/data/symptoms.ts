import type { SymptomItem } from '../types/pattern';

export const SYMPTOMS: SymptomItem[] = [
  {
    id: 'robotic-motion',
    label: '움직임이 기계적이고 딱딱하다',
    quote: '“애니메이션이 들어가긴 했는데 뭔가 로봇 같고 어색해요.”',
    description:
      '등속(Linear) 이동이나 감쇠 없는 정지 때문에 무게감과 관성이 빠진 상태입니다.',
    recommendedIds: [
      'easing-curve',
      'spring-physics',
      'overshoot-settle',
      'anticipation',
      'inertia-momentum-decay',
    ],
  },
  {
    id: 'abrupt-transition',
    label: '화면 전환이 뚝 끊기고 갑작스럽다',
    quote: '“방금 내가 누른 카드가 어디로 갔는지 모르겠고 화면이 퍽 바뀌어요.”',
    description:
      '이전 화면과 다음 화면을 이어주는 시각적 닻(Anchor)이나 방향 축이 없는 상태입니다.',
    recommendedIds: [
      'shared-element-morph',
      'container-transform',
      'directional-continuity',
      'cross-zoom-dissolve',
      'mask-clip-reveal',
    ],
  },
  {
    id: 'jarring-panel-toggle',
    label: '탭·아코디언·패널이 퍽퍽 바뀌어 산만하다',
    quote: '“탭이나 FAQ를 열 때마다 레이아웃이 툭툭 튀어서 눈이 피곤해요.”',
    description:
      '선택 인디케이터 이동이나 동적 높이 변화가 보간 없이 즉시 스위칭되는 상태입니다.',
    recommendedIds: [
      'shared-indicator-pill',
      'dynamic-height-accordion',
      'container-transform',
      'directional-continuity',
    ],
  },
  {
    id: 'flat-interaction',
    label: '클릭·호버 손맛이 없고 죽어 보인다',
    quote: '“버튼을 눌렀는지 안 눌렀는지 모르겠고 인터페이스에 생기가 없어요.”',
    description:
      '입력 순간의 미세한 물리 반응(압축·끌림·후속 동작)이 생략된 상태입니다.',
    recommendedIds: [
      'squish-press-feedback',
      'magnetic-pull',
      'follow-through',
      'morphing-state-button',
      'shimmer-optimistic',
    ],
  },
  {
    id: 'invisible-state-error',
    label: '오류나 처리 상태 변화가 눈에 잘 안 띈다',
    quote: '“비밀번호가 틀렸거나 저장이 끝났는데 변화가 약해서 놓치게 돼요.”',
    description:
      '정적인 텍스트 문구만 바뀌고 시선을 끄는 즉각적 상태 변형·부정 피드백 모션이 없는 상태입니다.',
    recommendedIds: [
      'error-shake-nudge',
      'morphing-state-button',
      'overshoot-settle',
      'shimmer-optimistic',
    ],
  },
  {
    id: 'stiff-gesture-scroll',
    label: '드래그·스크롤 끝자락이 뻣뻣하게 걸린다',
    quote: '“스와이프를 놓으면 뚝 멈추고, 스크롤 끝에서 벽에 부딪힌 느낌이 나요.”',
    description:
      '초기 속도를 이어받는 관성 감속(Inertia)과 경계 저항 탄성(Rubber-Banding)이 없는 상태입니다.',
    recommendedIds: [
      'inertia-momentum-decay',
      'rubber-banding',
      'spring-physics',
      'velocity-skew-stretch',
    ],
  },
  {
    id: 'cluttered-entrance',
    label: '요소들이 한꺼번에 떠서 산만하다',
    quote: '“페이지가 열릴 때 어디부터 봐야 할지 모르겠고 정신없어요.”',
    description:
      '시선 우선순위(Focal Point)와 등장 리듬(Choreography)이 설계되지 않은 상태입니다.',
    recommendedIds: [
      'stagger-choreography',
      'focus-dimming',
      'mask-clip-reveal',
      'kinetic-typography',
    ],
  },
  {
    id: 'boring-scroll',
    label: '긴 스크롤 페이지가 지루하고 평면적이다',
    quote: '“정보는 많은데 그냥 문서 내리는 느낌이라 끝까지 보게 되질 않아요.”',
    description:
      '스크롤 입력이 콘텐츠의 상태·깊이·방향·속도 변화와 연결되지 않은 정적 레이아웃입니다.',
    recommendedIds: [
      'scroll-linked-progress',
      'sticky-pinning',
      'horizontal-scroll-track',
      'parallax-depth',
      'velocity-skew-stretch',
      'speed-ramping',
    ],
  },
  {
    id: 'lacks-3d-depth',
    label: '3D/비주얼에 입체감·시네마틱 느낌이 없다',
    quote: '“Three.js를 넣었는데 그냥 3D 모델이 떠 있기만 하고 현장감이 약해요.”',
    description:
      '카메라 동선, 핫스팟 프레이밍, 공간 안개, 윤곽 조명(Rim Light), 파티클·셰이더 연출이 빠진 상태입니다.',
    recommendedIds: [
      'camera-spline-dolly',
      'orbit-hotspot-framing',
      'mouse-parallax-rig',
      'depth-of-field-fog',
      'rim-light-specular',
      'particle-flow-field',
      'shader-distortion',
    ],
  },
];
