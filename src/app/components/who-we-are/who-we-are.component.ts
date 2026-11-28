import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { I18nService } from '../../core/i18n.service';
import { LifecyclePreviewComponent } from './lifecycle-preview.component';

@Component({
  selector: 'app-who-we-are',
  imports: [LifecyclePreviewComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './who-we-are.component.html',
  styleUrl: './who-we-are.component.css',
})
export class WhoWeAreComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly sectionRef = viewChild<ElementRef<HTMLElement>>('sectionRef');
  readonly panelRef = viewChild<ElementRef<HTMLDivElement>>('panelRef');

  readonly activePhaseId = signal<string>('assembly');
  readonly activePhase = computed(() => {
    const phases = this.i18n.t().whoWeAre.phases;
    return phases.find((p) => p.id === this.activePhaseId()) ?? phases[0];
  });

  private reducedMotion = false;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function') {
        return;
      }

      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const rootEl = this.sectionRef()?.nativeElement;
      if (!rootEl || this.reducedMotion) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const phrases = rootEl.querySelectorAll<HTMLElement>('.wwa__phrase');
        if (phrases.length === 0) {
          return;
        }

        gsap.fromTo(
          phrases,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: '.wwa__manifesto',
              start: 'top 78%',
              end: 'bottom 45%',
              scrub: 0.6,
            },
          },
        );
      }, rootEl);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }

  selectPhase(id: string): void {
    if (this.activePhaseId() === id) {
      return;
    }

    this.activePhaseId.set(id);

    if (!isPlatformBrowser(this.platformId) || this.reducedMotion) {
      return;
    }

    const panel = this.panelRef()?.nativeElement;
    if (panel) {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: 'power2.out',
          overwrite: true,
        },
      );
    }
  }

  onPhaseHover(event: PointerEvent, id: string): void {
    if (event.pointerType === 'mouse') {
      this.selectPhase(id);
    }
  }
}
