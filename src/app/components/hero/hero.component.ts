import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly heroRoot = viewChild<ElementRef<HTMLElement>>('heroRoot');
  readonly logoStage = viewChild<ElementRef<HTMLDivElement>>('logoStage');

  readonly exploreWork = output<void>();
  readonly startConversation = output<void>();
  readonly scrollExplore = output<void>();
  readonly introRevealing = output<void>();

  readonly symbolPath =
    'M0 0H72L91 18L110 0H182V69L162 90L182 111V180H111L91 162L72 180H0V111L20 90L0 69Z M22 22H69V62L91 84L112 62V22H160V68H119L97 90L119 112H160V158H112V118L91 97L69 118V158H22V112H63L85 90L63 68H22Z';

  readonly letterPaths = [
    {
      id: 'a',
      d: 'M464 472H524L549 496V593H521V572L499 593H465L441 569V540L464 517H500L521 537V498H464Z M467 542H521V567H467Z',
    },
    {
      id: 't',
      d: 'M582 447H608V472H643V498H609V567H643V593H606L582 569V498H562V472H582Z',
    },
    {
      id: 'l',
      d: 'M659 422H686V593H659Z',
    },
    {
      id: 'o',
      d: 'M727 472H785L810 496V568L785 593H728L703 569V496Z M730 498H783V567H730Z',
    },
  ] as const;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        this.introRevealing.emit();
        return;
      }

      const rootEl = this.heroRoot()?.nativeElement;
      const logoEl = this.logoStage()?.nativeElement;
      if (!rootEl || !logoEl) {
        this.introRevealing.emit();
        return;
      }

      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Guard for jsdom / reduced-motion environments
      const samplePath = rootEl.querySelector<SVGPathElement>('.atlo-letter-stroke');
      const supportsSvgLength =
        samplePath !== null && typeof samplePath.getTotalLength === 'function';

      if (prefersReducedMotion || !supportsSvgLength) {
        this.introRevealing.emit();
        return;
      }

      const ctx = gsap.context(() => {
        const rect = logoEl.getBoundingClientRect();
        const viewportW = window.innerWidth;
        const viewportH = window.innerHeight;
        const introScale = viewportW >= 1024 ? 1.48 : viewportW >= 768 ? 1.28 : 1.12;

        // Calculate exact delta from viewport center to resting left-side slot
        const dx = viewportW / 2 - (rect.left + rect.width / 2);
        const dy = viewportH / 2 - (rect.top + rect.height / 2);

        const letterStrokes = Array.from(
          rootEl.querySelectorAll<SVGPathElement>('.atlo-letter-stroke'),
        );
        const letterFills = Array.from(
          rootEl.querySelectorAll<SVGPathElement>('.atlo-letter-fill'),
        );
        const symStroke = rootEl.querySelector<SVGPathElement>('.atlo-sym-stroke');

        // Prepare stroke dash lengths for draw effect
        if (symStroke) {
          const symLen = symStroke.getTotalLength();
          gsap.set(symStroke, {
            strokeDasharray: symLen,
            strokeDashoffset: symLen,
            opacity: 1,
          });
        }

        letterStrokes.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: len,
            strokeDashoffset: len,
            opacity: 1,
          });
        });

        // Initial intro states
        gsap.set(logoEl, { x: dx, y: dy, scale: introScale, transformOrigin: 'center center' });
        gsap.set('.atlo-sym', { x: 205 });
        gsap.set('.atlo-q1', { x: -24, y: -24, opacity: 0 });
        gsap.set('.atlo-q2', { x: 24, y: -24, opacity: 0 });
        gsap.set('.atlo-q3', { x: -24, y: 24, opacity: 0 });
        gsap.set('.atlo-q4', { x: 24, y: 24, opacity: 0 });
        gsap.set(letterFills, { opacity: 0 });

        gsap.set('.hero__reveal-line', { yPercent: 108, opacity: 0 });
        gsap.set('.hero__reveal-fade', { y: 18, opacity: 0 });
        gsap.set('.hero__foot', { opacity: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

        // 1. Symbol assembles dead-center (4 quadrants lock in + outline trace)
        tl.to(
          ['.atlo-q1', '.atlo-q2', '.atlo-q3', '.atlo-q4'],
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
          },
          0.1,
        );

        if (symStroke) {
          tl.to(
            symStroke,
            {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: 'power2.inOut',
            },
            0.05,
          ).to(
            symStroke,
            {
              opacity: 0,
              duration: 0.35,
            },
            0.72,
          );
        }

        // 2. Symbol slides to horizontal lockup position & wordmark "atlo" draws stroke-by-stroke
        tl.to(
          '.atlo-sym',
          {
            x: 0,
            duration: 0.65,
            ease: 'expo.inOut',
          },
          0.78,
        );

        tl.to(
          letterStrokes,
          {
            strokeDashoffset: 0,
            duration: 0.58,
            stagger: 0.09,
            ease: 'power2.inOut',
          },
          0.95,
        );

        tl.to(
          letterFills,
          {
            opacity: 1,
            duration: 0.42,
            stagger: 0.08,
            ease: 'power2.out',
          },
          1.25,
        );

        tl.to(
          letterStrokes,
          {
            opacity: 0,
            duration: 0.32,
          },
          1.52,
        );

        // 3. Entire assembled ATLO logo glides smoothly to the left side of the Hero
        tl.to(
          logoEl,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.92,
            ease: 'expo.inOut',
            clearProps: 'transform',
          },
          1.72,
        );

        // 4. Reveal Navbar + Hero editorial content as logo settles on the left
        tl.call(() => this.introRevealing.emit(), undefined, 2.08);

        tl.to(
          '.hero__reveal-line',
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
          },
          2.14,
        );

        tl.to(
          '.hero__reveal-fade',
          {
            y: 0,
            opacity: 1,
            duration: 0.64,
            stagger: 0.08,
          },
          2.34,
        );

        tl.to(
          '.hero__foot',
          {
            opacity: 1,
            duration: 0.56,
          },
          2.52,
        );
      }, rootEl);

      this.destroyRef.onDestroy(() => ctx.revert());
    });
  }

  onExploreWork(event: Event): void {
    event.preventDefault();
    this.exploreWork.emit();
  }

  onStartConversation(event: Event): void {
    event.preventDefault();
    this.startConversation.emit();
  }

  onScrollExplore(event: Event): void {
    event.preventDefault();
    this.scrollExplore.emit();
  }
}
