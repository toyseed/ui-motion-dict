import { lazy, Suspense } from 'react';
import type { CategoryId } from '../../types/pattern';
import { TimingDemo } from './TimingDemos';
import { TransitionDemo } from './TransitionDemos';
import { MicroDemo } from './MicroDemos';
import { ScrollDemo } from './ScrollDemos';

const Spatial3DDemo = lazy(() =>
  import('./Spatial3DDemos').then((m) => ({ default: m.Spatial3DDemo }))
);

interface DemoRendererProps {
  patternId: string;
  category: CategoryId;
  mode: 'before' | 'after';
  params: Record<string, number>;
  replayKey: number;
  onParamChange?: (key: string, val: number) => void;
}

export function DemoRenderer({
  patternId,
  category,
  mode,
  params,
  replayKey,
  onParamChange,
}: DemoRendererProps) {
  switch (category) {
    case 'timing-physics':
      return (
        <TimingDemo
          patternId={patternId}
          mode={mode}
          params={params}
          replayKey={replayKey}
          onParamChange={onParamChange}
        />
      );
    case 'transitions-continuity':
      return (
        <TransitionDemo
          patternId={patternId}
          mode={mode}
          params={params}
          replayKey={replayKey}
          onParamChange={onParamChange}
        />
      );
    case 'micro-interactions':
      return (
        <MicroDemo
          patternId={patternId}
          mode={mode}
          params={params}
          replayKey={replayKey}
          onParamChange={onParamChange}
        />
      );
    case 'scroll-rhythm':
      return (
        <ScrollDemo
          patternId={patternId}
          mode={mode}
          params={params}
          replayKey={replayKey}
          onParamChange={onParamChange}
        />
      );
    case 'spatial-3d':
      return (
        <Suspense
          fallback={
            <div className="h-60 flex items-center justify-center text-xs font-mono text-slate-400">
              Three.js 3D 스테이지 로딩 중...
            </div>
          }
        >
          <Spatial3DDemo
            patternId={patternId}
            mode={mode}
            params={params}
            replayKey={replayKey}
            onParamChange={onParamChange}
          />
        </Suspense>
      );
  }
}
