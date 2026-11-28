import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NAV_ITEMS, NavSectionId } from '../../core/navigation.model';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly activeSection = input<NavSectionId | null>(null);
  readonly mobileMenuOpen = input<boolean>(false);
  readonly introReady = input<boolean>(true);

  readonly navigateSection = output<NavSectionId>();
  readonly toggleMobileMenu = output<void>();
  readonly startProject = output<void>();
  readonly goHome = output<void>();

  readonly navItems = NAV_ITEMS;
  readonly isFloating = signal(false);

  readonly menuTrigger = viewChild<ElementRef<HTMLButtonElement>>('menuTrigger');

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const updateScrollState = () => {
        const threshold = window.innerHeight * 0.5;
        const nextFloating = window.scrollY >= threshold;
        if (this.isFloating() !== nextFloating) {
          this.isFloating.set(nextFloating);
        }
      };

      updateScrollState();
      window.addEventListener('scroll', updateScrollState, { passive: true });
      window.addEventListener('resize', updateScrollState, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', updateScrollState);
        window.removeEventListener('resize', updateScrollState);
      });
    });
  }

  onLogoClick(event: Event): void {
    event.preventDefault();
    this.goHome.emit();
  }

  onNavClick(event: Event, section: NavSectionId): void {
    event.preventDefault();
    this.navigateSection.emit(section);
  }

  onCtaClick(event: Event): void {
    event.preventDefault();
    this.startProject.emit();
  }

  onToggleLang(): void {
    this.i18n.toggleLanguage();
  }

  focusTrigger(): void {
    this.menuTrigger()?.nativeElement.focus();
  }
}
