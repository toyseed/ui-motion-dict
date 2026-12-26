# MotionDict

웹 UI · 앱 애니메이션 · Three.js 3D 공간 연출의 핵심 패턴 35가지를 **Before/After 인터랙티브 데모**와 **실무 리뷰 표현**으로 정리한 학습 사전입니다.

- **Live Demo**: https://blog.toyseed.tech/ui-motion-dict/

---

## 주요 기능

- **35개 모션·공간 패턴 사전**: 카테고리·도메인 필터, 키워드/증상 통합 검색 (`/` 단축키)
- **Live Interactive Playground**: `After / Before / 나란히(비교)` 전환, 실시간 파라미터 슬라이더, 3D `꾹 눌러 Before 비교`
- **실무 리뷰 가이드 & 스펙 복사**: 상황별 리뷰 문장 복사, 슬라이더 수치가 실시간 반영되는 코드 스니펫, 개발자·AI 전달용 스펙 복사
- **증상으로 찾기 (Reverse Lookup)**: 기법 이름이 떠오르지 않을 때 증상 9가지에서 추천 패턴 바로 탐색
- **실무 조합 레시피**: 대표적인 웹·앱·3D 인터랙션 조합 6종 및 레시피별 학습 진척도 표시
- **학습 진행률 & 테마**: `localStorage` 기반 학습 완료 체크, 시스템 연동 다크/라이트 모드

## 카테고리 구성 (총 35개)

| 코드 | 카테고리 | 수량 | 대표 패턴 |
|---|---|---:|---|
| `TP` | 타이밍 & 물리 (Timing & Physics) | 7 | Easing Curve, Spring Physics, Stagger, Inertia Decay, Rubber-Banding |
| `TR` | 전환 & 연속성 (Transitions & Continuity) | 7 | Shared Element Morph, Mask Reveal, Shared Indicator, Dynamic Height Accordion |
| `MI` | 마이크로 인터랙션 (Micro-interactions) | 7 | Squish Press, Magnetic Pull, Focus Dimming, Morphing State Button, Error Shake |
| `SR` | 스크롤 & 리듬 (Scroll & Narrative Pacing) | 7 | Scroll-Linked Progress, Sticky Pinning, Parallax, Horizontal Track, Velocity Skew |
| `SP` | 3D · 카메라 · 공간 (3D, Camera & Spatial) | 7 | Camera Spline Dolly, Mouse Parallax Rig, Atmospheric Fog, Rim Light, Hotspot Framing, Particle Flow Field |

## 기술 스택

- **Framework**: React 19, TypeScript, Vite 6
- **Styling**: Tailwind CSS v4
- **Animation & 3D**: Motion (`motion/react`), Three.js, Lucide React
- **Deploy**: GitHub Actions → GitHub Pages

## 로컬 실행

```bash
npm install
npm run dev
```

프로덕션 빌드:

```bash
npm run build
```

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`을 통해 GitHub Pages로 자동 배포됩니다.
