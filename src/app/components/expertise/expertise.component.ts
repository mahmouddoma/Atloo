import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-expertise',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './expertise.component.html',
  styleUrl: './expertise.component.css',
})
export class ExpertiseComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly activeId = signal<string | null>('product-engineering');
  readonly hoveredId = signal<string | null>(null);

  readonly panels = viewChildren<ElementRef<HTMLDivElement>>('panelEl');

  private reducedMotion = false;
  private initialized = false;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      this.reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.syncPanels(true);
      this.initialized = true;
    });

    effect(() => {
      // Track activeId & language changes so height adapts when switching AR/EN
      this.activeId();
      this.i18n.lang();

      if (!this.initialized || !isPlatformBrowser(this.platformId)) {
        return;
      }

      this.syncPanels(false);
    });

    this.destroyRef.onDestroy(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      this.panels().forEach((ref) => gsap.killTweensOf(ref.nativeElement));
    });
  }

  toggleItem(id: string): void {
    this.activeId.update((current) => (current === id ? null : id));
  }

  onPointerEnter(event: PointerEvent, id: string): void {
    if (event.pointerType === 'mouse') {
      this.hoveredId.set(id);
    }
  }

  onPointerLeave(): void {
    this.hoveredId.set(null);
  }

  isDimmed(id: string): boolean {
    const hovered = this.hoveredId();
    if (hovered !== null) {
      return hovered !== id;
    }
    return false;
  }

  private syncPanels(immediate: boolean): void {
    const currentActive = this.activeId();

    this.panels().forEach((panelRef) => {
      const el = panelRef.nativeElement;
      const itemId = el.dataset['itemId'];
      const isOpen = itemId === currentActive;

      gsap.killTweensOf(el);

      if (immediate || this.reducedMotion) {
        gsap.set(el, {
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        });
        return;
      }

      if (isOpen) {
        gsap.to(el, {
          height: 'auto',
          opacity: 1,
          duration: 0.48,
          ease: 'expo.out',
          overwrite: true,
        });
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.34,
          ease: 'power2.inOut',
          overwrite: true,
        });
      }
    });
  }
}
