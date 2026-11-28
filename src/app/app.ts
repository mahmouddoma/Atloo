import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MobileNavComponent } from './components/mobile-nav/mobile-nav.component';
import { HeroComponent } from './components/hero/hero.component';
import { WhoWeAreComponent } from './components/who-we-are/who-we-are.component';
import { ExpertiseComponent } from './components/expertise/expertise.component';
import { NavSectionId } from './core/navigation.model';
import { I18nService } from './core/i18n.service';

@Component({
  selector: 'app-root',
  imports: [
    NavbarComponent,
    MobileNavComponent,
    HeroComponent,
    WhoWeAreComponent,
    ExpertiseComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly navbar = viewChild(NavbarComponent);

  readonly activeSection = signal<NavSectionId | null>(null);
  readonly mobileMenuOpen = signal(false);
  readonly heroIntroReady = signal(false);
  readonly showBackToTop = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      const updateBackToTop = () => {
        const visible = window.scrollY >= window.innerHeight * 0.5;
        if (this.showBackToTop() !== visible) {
          this.showBackToTop.set(visible);
        }
      };

      updateBackToTop();
      window.addEventListener('scroll', updateBackToTop, { passive: true });
      window.addEventListener('resize', updateBackToTop, { passive: true });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', updateBackToTop);
        window.removeEventListener('resize', updateBackToTop);
      });
    });
  }

  onHeroIntroRevealing(): void {
    this.heroIntroReady.set(true);
  }

  readonly activeChapterLabel = computed(() => {
    const active = this.activeSection();
    const chapters = this.i18n.t().nav.chapters;
    if (!active || active === 'about' || active === 'expertise') {
      return chapters.default;
    }
    return chapters[active];
  });

  onGoHome(): void {
    this.mobileMenuOpen.set(false);
    this.activeSection.set(null);
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  onNavigateSection(section: NavSectionId): void {
    this.activeSection.set(section);
    this.closeMobileMenu(false);
    const targetId =
      section === 'about'
        ? 'about'
        : section === 'expertise'
          ? 'expertise'
          : 'explore';
    this.scrollToElement(targetId);
  }

  onStartProject(): void {
    this.activeSection.set('contact');
    this.closeMobileMenu(false);
    this.scrollToElement('explore');
  }

  onToggleMobileMenu(): void {
    const next = !this.mobileMenuOpen();
    this.mobileMenuOpen.set(next);
  }

  closeMobileMenu(restoreFocus = true): void {
    if (!this.mobileMenuOpen()) {
      return;
    }
    this.mobileMenuOpen.set(false);
    if (restoreFocus) {
      this.navbar()?.focusTrigger();
    }
  }

  scrollToAbout(): void {
    this.activeSection.set('about');
    this.scrollToElement('about');
  }

  private scrollToElement(elementId: string): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = document.getElementById(elementId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
