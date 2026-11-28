import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the ATLO portfolio shell', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the primary hero headline and brand mission', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const heading = compiled.querySelector('h1');
    expect(heading?.textContent).toContain('We engineer');
    expect(heading?.textContent).toContain('what’s next.');

    expect(compiled.textContent).toContain(
      'Creating intelligent, enduring, and exceptional digital experiences',
    );
  });

  it('should render all four primary navigation links', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const links = Array.from(compiled.querySelectorAll('header nav a')).map((a) =>
      a.textContent?.trim(),
    );
    expect(links).toEqual(['About', 'Expertise', 'Work', 'Approach']);
  });

  it('should toggle the mobile navigation dialog', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const trigger = compiled.querySelector<HTMLButtonElement>('.navbar__trigger');
    expect(trigger).toBeTruthy();
    expect(compiled.querySelector('#atlo-mobile-nav')).toBeNull();

    trigger?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#atlo-mobile-nav')).not.toBeNull();

    const closeBtn = compiled.querySelector<HTMLButtonElement>('.mobile-nav__close');
    closeBtn?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('#atlo-mobile-nav')).toBeNull();
  });

  it('should render the Who We Are manifesto and interactive ATLO lifecycle tabs', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const section = compiled.querySelector('#about');
    expect(section).not.toBeNull();
    expect(section?.textContent).toContain('ATLO is a software engineering company.');

    const tabs = Array.from(section?.querySelectorAll<HTMLButtonElement>('.wwa__tab') ?? []);
    expect(tabs.length).toBe(4);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');

    tabs[2].click();
    fixture.detectChanges();
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    expect(section?.textContent).toContain('Disciplined, zero-drama production rollouts.');

    const aboutLink = compiled.querySelector<HTMLAnchorElement>('header nav a');
    expect(aboutLink?.getAttribute('href')).toBe('#about');
  });

  it('should toggle between English (LTR) and Arabic (RTL)', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const langBtn = compiled.querySelector<HTMLButtonElement>('.navbar__lang');
    expect(langBtn?.textContent?.trim()).toBe('عربي');

    langBtn?.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
    expect(compiled.querySelector('h1')?.textContent).toContain('نُهندس');
    expect(compiled.querySelector('.navbar__lang')?.textContent?.trim()).toBe('EN');

    // Reset back to EN
    langBtn?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.documentElement.dir).toBe('ltr');
  });

  it('should render the interactive Expertise editorial list and toggle rows', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const section = compiled.querySelector('#expertise');
    expect(section).not.toBeNull();

    const triggers = Array.from(
      section?.querySelectorAll<HTMLButtonElement>('.exp__trigger') ?? [],
    );
    expect(triggers.length).toBe(4);
    expect(triggers[0].getAttribute('aria-expanded')).toBe('true');
    expect(triggers[1].getAttribute('aria-expanded')).toBe('false');

    triggers[1].click();
    fixture.detectChanges();
    expect(triggers[0].getAttribute('aria-expanded')).toBe('false');
    expect(triggers[1].getAttribute('aria-expanded')).toBe('true');
  });
});
