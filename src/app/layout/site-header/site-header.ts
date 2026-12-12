import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { MobileMenu } from '../mobile-menu/mobile-menu';
import { ScrollSpyService, navItems } from '../../core/scroll-spy.service';

interface LinkMetrics {
  readonly left: number;
  readonly width: number;
}

@Component({
  selector: 'app-site-header',
  imports: [MobileMenu],
  templateUrl: './site-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly navItems = navItems;
  protected readonly activeSection = this.scrollSpy.activeSection;
  protected readonly scrolled = signal(false);

  private readonly header = viewChild.required<ElementRef<HTMLElement>>('header');
  private readonly nav = viewChild<ElementRef<HTMLElement>>('nav');
  private readonly navLinks = viewChildren<ElementRef<HTMLAnchorElement>>('navLink');
  private readonly linkMetrics = signal<readonly LinkMetrics[]>([]);

  protected readonly indicatorTransform = computed(() => {
    const index = navItems.findIndex((item) => item.id === this.activeSection());
    const metrics = this.linkMetrics()[index];

    return metrics ? `translate3d(${metrics.left}px, 0, 0) scaleX(${metrics.width})` : 'scaleX(0)';
  });

  constructor() {
    afterNextRender(() => {
      const header = this.header().nativeElement;
      let stopSpy = this.scrollSpy.start(() => header.getBoundingClientRect().height);

      const resizeObserver = new ResizeObserver(() => {
        stopSpy();
        stopSpy = this.scrollSpy.start(() => header.getBoundingClientRect().height);
        this.measureLinks();
      });

      resizeObserver.observe(header);
      resizeObserver.observe(this.nav()?.nativeElement ?? header);

      const updateHeaderState = () => {
        this.scrolled.set(window.scrollY > 8);
      };

      updateHeaderState();
      window.addEventListener('scroll', updateHeaderState, { passive: true });

      this.measureLinks();

      this.destroyRef.onDestroy(() => {
        stopSpy();
        resizeObserver.disconnect();
        window.removeEventListener('scroll', updateHeaderState);
      });
    });
  }

  private measureLinks(): void {
    const metrics = this.navLinks().map(({ nativeElement }) => ({
      left: nativeElement.offsetLeft,
      width: nativeElement.offsetWidth,
    }));

    this.linkMetrics.set(metrics);
  }
}
