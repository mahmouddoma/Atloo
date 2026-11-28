import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-modular-sculpture',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './modular-sculpture.component.html',
  styleUrl: './modular-sculpture.component.css',
})
export class ModularSculptureComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly stageRef = viewChild<ElementRef<HTMLDivElement>>('stageRef');

  readonly symbolPath =
    'M0 0H72L91 18L110 0H182V69L162 90L182 111V180H111L91 162L72 180H0V111L20 90L0 69Z M22 22H69V62L91 84L112 62V22H160V68H119L97 90L119 112H160V158H112V118L91 97L69 118V158H22V112H63L85 90L63 68H22Z';

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function') {
        return;
      }

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      if (prefersReducedMotion || !supportsFinePointer) {
        return;
      }

      const stage = this.stageRef()?.nativeElement;
      if (!stage) {
        return;
      }

      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;
      let rafId: number | null = null;

      const tick = () => {
        currentX += (targetX - currentX) * 0.09;
        currentY += (targetY - currentY) * 0.09;

        stage.style.setProperty('--px', `${currentX.toFixed(2)}px`);
        stage.style.setProperty('--py', `${currentY.toFixed(2)}px`);

        if (Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      const scheduleTick = () => {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(tick);
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        const rect = stage.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
          return;
        }
        const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        targetX = Math.max(-1, Math.min(1, normX)) * 5;
        targetY = Math.max(-1, Math.min(1, normY)) * 5;
        scheduleTick();
      };

      const onPointerLeave = () => {
        targetX = 0;
        targetY = 0;
        scheduleTick();
      };

      stage.addEventListener('pointermove', onPointerMove, { passive: true });
      stage.addEventListener('pointerleave', onPointerLeave, { passive: true });

      this.destroyRef.onDestroy(() => {
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('pointerleave', onPointerLeave);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      });
    });
  }
}
