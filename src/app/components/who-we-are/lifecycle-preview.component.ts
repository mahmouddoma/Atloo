import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-lifecycle-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lifecycle-preview.component.html',
  styleUrl: './lifecycle-preview.component.css',
})
export class LifecyclePreviewComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly phase = input.required<string>();
  readonly svgRef = viewChild<ElementRef<SVGSVGElement>>('svgRef');

  readonly symbolPath =
    'M0 0H72L91 18L110 0H182V69L162 90L182 111V180H111L91 162L72 180H0V111L20 90L0 69Z M22 22H69V62L91 84L112 62V22H160V68H119L97 90L119 112H160V158H112V118L91 97L69 118V158H22V112H63L85 90L63 68H22Z';

  private activeTl: gsap.core.Timeline | null = null;

  constructor() {
    effect(() => {
      const current = this.phase();

      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const svg = this.svgRef()?.nativeElement;
      if (!svg) {
        return;
      }

      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const q1 = svg.querySelector('.mark__q1');
      const q2 = svg.querySelector('.mark__q2');
      const q3 = svg.querySelector('.mark__q3');
      const q4 = svg.querySelector('.mark__q4');
      const group = svg.querySelector('.mark__group');

      if (!q1 || !q2 || !q3 || !q4 || !group) {
        return;
      }

      this.killActive();

      const quads = [q1, q2, q3, q4];
      gsap.killTweensOf([group, ...quads]);

      gsap.set(group, { transformOrigin: '91px 90px' });
      gsap.set(q1, { transformOrigin: '45px 45px' });
      gsap.set(q2, { transformOrigin: '136px 45px' });
      gsap.set(q3, { transformOrigin: '45px 135px' });
      gsap.set(q4, { transformOrigin: '136px 135px' });

      if (reduced) {
        gsap.set(group, { rotation: 0 });
        gsap.set(quads, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 });
        return;
      }

      if (current === 'assembly') {
        this.activeTl = this.buildAssemblyTimeline(group, q1, q2, q3, q4);
      } else if (current === 'test') {
        this.activeTl = this.buildTestTimeline(group, q1, q2, q3, q4);
      } else if (current === 'launch') {
        this.activeTl = this.buildLaunchTimeline(group, q1, q2, q3, q4);
      } else {
        this.activeTl = this.buildOperationsTimeline(group, q1, q2, q3, q4);
      }
    });

    this.destroyRef.onDestroy(() => this.killActive());
  }

  /**
   * 01 Assembly: Modular pieces start separated & rotated, then lock sequentially
   * Q1 -> Q2 -> Q3 -> Q4 into a cohesive architecture, pulse as one, and cycle cleanly.
   */
  private buildAssemblyTimeline(
    group: Element,
    q1: Element,
    q2: Element,
    q3: Element,
    q4: Element,
  ): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });

    tl.to(group, { rotation: 0, duration: 0.45, ease: 'expo.out' }, 0)
      .to(q1, { x: -26, y: -26, rotation: -12, scale: 0.88, opacity: 0.45, duration: 0.45, ease: 'power2.out' }, 0)
      .to(q2, { x: 26, y: -26, rotation: 12, scale: 0.88, opacity: 0.45, duration: 0.45, ease: 'power2.out' }, 0)
      .to(q3, { x: -26, y: 26, rotation: 12, scale: 0.88, opacity: 0.45, duration: 0.45, ease: 'power2.out' }, 0)
      .to(q4, { x: 26, y: 26, rotation: -12, scale: 0.88, opacity: 0.45, duration: 0.45, ease: 'power2.out' }, 0)
      // Sequential precision lock-in
      .to(q1, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.52, ease: 'expo.out' }, 0.55)
      .to(q2, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.52, ease: 'expo.out' }, 0.72)
      .to(q3, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.52, ease: 'expo.out' }, 0.89)
      .to(q4, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.52, ease: 'expo.out' }, 1.06)
      // Unified lock confirmation settle
      .to(group, { scale: 1.03, duration: 0.22, ease: 'power2.out' }, 1.52)
      .to(group, { scale: 1, duration: 0.42, ease: 'expo.out' }, 1.74)
      // Hold unified assembled state
      .to({}, { duration: 1.0 });

    return tl;
  }

  /**
   * 02 Test: Continuous unit-by-unit verification sweep across all 4 modules.
   * Each module steps out along its diagonal, illuminates to 100%, verifies, and locks back.
   */
  private buildTestTimeline(
    group: Element,
    q1: Element,
    q2: Element,
    q3: Element,
    q4: Element,
  ): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1 });
    const units: readonly { el: Element; dx: number; dy: number }[] = [
      { el: q1, dx: -16, dy: -16 },
      { el: q2, dx: 16, dy: -16 },
      { el: q4, dx: 16, dy: 16 },
      { el: q3, dx: -16, dy: 16 },
    ];

    tl.to(group, { rotation: 0, scale: 1, duration: 0.4, ease: 'expo.out' }, 0).to(
      [q1, q2, q3, q4],
      { x: 0, y: 0, rotation: 0, scale: 0.95, opacity: 0.24, duration: 0.4, ease: 'power2.out' },
      0,
    );

    units.forEach((unit) => {
      tl.to(unit.el, {
        x: unit.dx,
        y: unit.dy,
        scale: 1.08,
        opacity: 1,
        duration: 0.42,
        ease: 'expo.out',
      })
        .to(unit.el, { duration: 0.32 })
        .to(unit.el, {
          x: 0,
          y: 0,
          scale: 0.95,
          opacity: 0.24,
          duration: 0.36,
          ease: 'power2.inOut',
        });
    });

    return tl;
  }

  /**
   * 03 Launch: Modules align into a horizontal rollout trajectory and fire a
   * synchronized staggered forward wave from left to right.
   */
  private buildLaunchTimeline(
    group: Element,
    q1: Element,
    q2: Element,
    q3: Element,
    q4: Element,
  ): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.65 });

    // Unfold into clean horizontal rollout formation
    tl.to(group, { rotation: 0, scale: 1, duration: 0.55, ease: 'expo.out' }, 0)
      .to(q1, { x: -56, y: 45, rotation: 0, scale: 0.62, opacity: 0.45, duration: 0.62, ease: 'expo.out' }, 0)
      .to(q2, { x: -86, y: 45, rotation: 0, scale: 0.62, opacity: 0.62, duration: 0.62, ease: 'expo.out' }, 0.05)
      .to(q3, { x: 66, y: -45, rotation: 0, scale: 0.62, opacity: 0.8, duration: 0.62, ease: 'expo.out' }, 0.1)
      .to(q4, { x: 36, y: -45, rotation: 0, scale: 0.62, opacity: 1, duration: 0.62, ease: 'expo.out' }, 0.15)
      // Staged rollout wave (Q1 -> Q2 -> Q3 -> Q4)
      .to(q1, { y: 31, opacity: 1, duration: 0.32, ease: 'power2.out' }, 0.85)
      .to(q1, { y: 45, opacity: 0.48, duration: 0.42, ease: 'power2.inOut' }, 1.17)
      .to(q2, { y: 31, opacity: 1, duration: 0.32, ease: 'power2.out' }, 0.99)
      .to(q2, { y: 45, opacity: 0.65, duration: 0.42, ease: 'power2.inOut' }, 1.31)
      .to(q3, { y: -59, opacity: 1, duration: 0.32, ease: 'power2.out' }, 1.13)
      .to(q3, { y: -45, opacity: 0.82, duration: 0.42, ease: 'power2.inOut' }, 1.45)
      .to(q4, { y: -59, scale: 0.68, opacity: 1, duration: 0.34, ease: 'power2.out' }, 1.27)
      .to(q4, { y: -45, scale: 0.62, opacity: 1, duration: 0.44, ease: 'power2.inOut' }, 1.61);

    return tl;
  }

  /**
   * 04 Operations: Unified Swiss-watch mechanical stability.
   * All 4 modules lock tight, then execute calm 90-degree precision index turns
   * with a subtle breathe-and-click cadence representing 24/7 continuous reliability.
   */
  private buildOperationsTimeline(
    group: Element,
    q1: Element,
    q2: Element,
    q3: Element,
    q4: Element,
  ): gsap.core.Timeline {
    const tl = gsap.timeline({ repeat: -1 });

    // Lock into unified symbol first
    tl.to(group, { rotation: 0, scale: 1, duration: 0.55, ease: 'expo.out' }, 0).to(
      [q1, q2, q3, q4],
      { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'expo.out' },
      0,
    );

    const angles = [90, 180, 270, 360];
    angles.forEach((angle) => {
      tl.to({}, { duration: 0.65 })
        // Subtle expansion during mechanical turn
        .to(q1, { x: -5, y: -5, duration: 0.28, ease: 'power2.out' })
        .to(q2, { x: 5, y: -5, duration: 0.28, ease: 'power2.out' }, '<')
        .to(q3, { x: -5, y: 5, duration: 0.28, ease: 'power2.out' }, '<')
        .to(q4, { x: 5, y: 5, duration: 0.28, ease: 'power2.out' }, '<')
        .to(group, { rotation: angle, duration: 0.68, ease: 'expo.inOut' }, '<0.05')
        // Crisp click back to seamless locked state
        .to([q1, q2, q3, q4], { x: 0, y: 0, duration: 0.34, ease: 'expo.out' }, '-=0.22');
    });

    tl.set(group, { rotation: 0 });
    return tl;
  }

  private killActive(): void {
    if (this.activeTl) {
      this.activeTl.kill();
      this.activeTl = null;
    }
  }
}
