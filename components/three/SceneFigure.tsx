'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { SceneKind } from './geometry';
import { ScenePoster } from './ScenePoster';

const labels = {
  hero: 'Volumetric point cloud',
  goal: 'Spatial helix',
  brain: 'Illustrative brain',
};

export function SceneFigure({ kind }: { kind: SceneKind }) {
  const host = useRef<HTMLDivElement>(null);
  const instructions = useId();
  const [status, setStatus] = useState<'static' | 'loading' | 'ready' | 'failed'>('static');
  const ready = status === 'ready';

  useEffect(() => {
    const element = host.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    let cancelled = false;
    let dispose: (() => void) | undefined;
    const fail = () => {
      dispose?.();
      dispose = undefined;
      if (!cancelled) setStatus('failed');
    };
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || cancelled) return;
        observer.disconnect();
        setStatus('loading');
        try {
          const { mountScene } = await import('./renderer');
          if (cancelled) return;
          dispose = mountScene(element, kind, fail);
          setStatus('ready');
        } catch {
          fail();
        }
      },
      { rootMargin: '100px' },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, [kind]);

  return (
    <figure className={`scene-figure scene-${kind}`} aria-label={labels[kind]}>
      <div className="scene-viewport" data-state={status}>
        <div className="scene-poster" aria-hidden={ready}>
          <ScenePoster kind={kind} />
        </div>
        <div
          className="scene-host"
          ref={host}
          role={ready ? 'group' : undefined}
          aria-label={ready ? `${labels[kind]} view` : undefined}
          aria-describedby={ready ? instructions : undefined}
          tabIndex={ready ? 0 : undefined}
        />
      </div>
      <span id={instructions} hidden>
        Use the arrow keys to rotate the view. Press Home to reset it.
      </span>
      <figcaption>
        {kind === 'brain'
          ? 'Illustrative brain model. Not diagnostic imagery or validated research output.'
          : 'Procedural illustration. Not experimental data.'}
      </figcaption>
    </figure>
  );
}
