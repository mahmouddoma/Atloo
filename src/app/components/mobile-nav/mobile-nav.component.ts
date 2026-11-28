import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NAV_ITEMS, NavSectionId } from '../../core/navigation.model';
import { I18nService } from '../../core/i18n.service';

@Component({
  selector: 'app-mobile-nav',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mobile-nav.component.html',
  styleUrl: './mobile-nav.component.css',
})
export class MobileNavComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  readonly i18n = inject(I18nService);

  readonly isOpen = input<boolean>(false);
  readonly activeSection = input<NavSectionId | null>(null);

  readonly closed = output<void>();
  readonly navigateSection = output<NavSectionId>();
  readonly startProject = output<void>();

  readonly navItems = NAV_ITEMS;
  readonly dialogEl = viewChild<ElementRef<HTMLDivElement>>('dialogEl');
  readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');

  constructor() {
    effect((onCleanup) => {
      const open = this.isOpen();
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      if (!open) {
        return;
      }

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const focusTimer = window.setTimeout(() => {
        this.closeBtn()?.nativeElement.focus();
      }, 40);

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          this.closed.emit();
          return;
        }

        if (event.key !== 'Tab') {
          return;
        }

        const container = this.dialogEl()?.nativeElement;
        if (!container) {
          return;
        }

        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );

        if (focusables.length === 0) {
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      };

      document.addEventListener('keydown', handleKeyDown);

      onCleanup(() => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = previousOverflow;
        document.removeEventListener('keydown', handleKeyDown);
      });
    });

    this.destroyRef.onDestroy(() => {
      if (isPlatformBrowser(this.platformId)) {
        document.body.style.overflow = '';
      }
    });
  }

  onNavClick(event: Event, id: NavSectionId): void {
    event.preventDefault();
    this.navigateSection.emit(id);
  }

  onCtaClick(event: Event): void {
    event.preventDefault();
    this.startProject.emit();
  }
}
