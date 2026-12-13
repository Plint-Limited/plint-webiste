import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  commandPaletteCopy,
  commandPaletteItems,
  type CommandPaletteItem,
} from '../../content/command-palette';
import { CommandPaletteService } from '../../core/command-palette.service';
import { MotionService } from '../../core/motion.service';

interface RankedItem {
  readonly item: CommandPaletteItem;
  readonly index: number;
  readonly score: number;
}

const OPEN_CLOSE_MS = 180;

@Component({
  selector: 'app-palette-dialog',
  templateUrl: './palette-dialog.html',
  styleUrl: './palette-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaletteDialog {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly palette = inject(CommandPaletteService);
  private readonly motion = inject(MotionService);
  private readonly searchInput = viewChild<ElementRef<HTMLInputElement>>('searchInput');
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  protected readonly copy = commandPaletteCopy;
  protected readonly rendered = signal(false);
  protected readonly closing = signal(false);
  protected readonly query = signal('');
  protected readonly activeIndex = signal(0);

  protected readonly results = computed<readonly CommandPaletteItem[]>(() => {
    const query = this.query().trim().toLocaleLowerCase('en');

    if (!query) {
      return commandPaletteItems;
    }

    return commandPaletteItems
      .map<RankedItem>((item, index) => ({ item, index, score: this.matchScore(item, query) }))
      .filter((entry) => entry.score >= 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map((entry) => entry.item);
  });

  protected readonly activeId = computed(() => {
    const item = this.results()[this.activeIndex()];

    return item ? this.optionId(item) : null;
  });

  private previousFocus: HTMLElement | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private focusTimer: ReturnType<typeof setTimeout> | null = null;
  private scrollTimer: ReturnType<typeof setTimeout> | null = null;
  private reducedMotion = false;
  private smallQuery: MediaQueryList | null = null;
  private locked = false;

  constructor() {
    effect(() => {
      if (this.palette.isOpen()) {
        this.show();
      } else {
        this.hide();
      }
    });

    afterNextRender(() => {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.smallQuery = window.matchMedia('(max-width: 899px)');
      this.smallQuery.addEventListener('change', this.onSmallViewport);
    });

    this.destroyRef.onDestroy(() => {
      this.clearTimers();
      this.unlockScroll();
      this.smallQuery?.removeEventListener('change', this.onSmallViewport);
    });
  }

  protected optionId(item: CommandPaletteItem): string {
    return `palette-option-${item.id}`;
  }

  protected onQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.activeIndex.set(this.results().length > 0 ? 0 : -1);
    this.scrollActiveIntoView();
  }

  protected onOptionHover(index: number): void {
    if (index !== this.activeIndex()) {
      this.activeIndex.set(index);
    }
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.palette.close();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.palette.close();
      return;
    }

    if (event.key === 'Tab') {
      this.trapTab(event);
      return;
    }

    if (event.target !== this.searchInput()?.nativeElement) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.moveActive(1);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.moveActive(-1);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      this.activeIndex.set(this.results().length > 0 ? 0 : -1);
      this.scrollActiveIntoView();
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      this.activeIndex.set(this.results().length - 1);
      this.scrollActiveIntoView();
      return;
    }

    if (event.key === 'Enter') {
      const item = this.results()[this.activeIndex()];

      if (item) {
        event.preventDefault();
        this.activate(item);
      }
    }
  }

  protected activate(item: CommandPaletteItem): void {
    this.palette.close();

    if (item.path) {
      void this.router.navigateByUrl(item.path);
      return;
    }

    if (item.href) {
      this.document.defaultView?.location.assign(item.href);
    }
  }

  private show(): void {
    this.clearTimers();

    if (this.rendered()) {
      this.closing.set(false);
      this.focusSearch();
      return;
    }

    this.previousFocus =
      this.document.activeElement instanceof HTMLElement ? this.document.activeElement : null;
    this.query.set('');
    this.activeIndex.set(0);
    this.closing.set(false);
    this.rendered.set(true);
    this.lockScroll();
    this.focusSearch();
  }

  private hide(): void {
    if (!this.rendered() || this.closing()) {
      return;
    }

    this.closing.set(true);

    if (this.reducedMotion) {
      this.finishClose();
      return;
    }

    this.closeTimer = setTimeout(() => this.finishClose(), OPEN_CLOSE_MS);
  }

  private finishClose(): void {
    this.rendered.set(false);
    this.closing.set(false);
    this.unlockScroll();

    const target = this.previousFocus;
    this.previousFocus = null;

    if (
      target &&
      target !== this.document.body &&
      target !== this.document.documentElement &&
      target.isConnected &&
      target.getClientRects().length > 0
    ) {
      target.focus();
      return;
    }

    this.document.getElementById('main-content')?.focus();
  }

  private focusSearch(): void {
    if (this.focusTimer) {
      clearTimeout(this.focusTimer);
    }

    this.focusTimer = setTimeout(() => this.searchInput()?.nativeElement.focus(), 0);
  }

  private moveActive(delta: number): void {
    const count = this.results().length;

    if (count === 0) {
      return;
    }

    const current = this.activeIndex();
    this.activeIndex.set((current + delta + count) % count);
    this.scrollActiveIntoView();
  }

  private scrollActiveIntoView(): void {
    if (this.scrollTimer) {
      clearTimeout(this.scrollTimer);
    }

    this.scrollTimer = setTimeout(() => {
      const id = this.activeId();
      const option = id ? this.document.getElementById(id) : null;
      option?.scrollIntoView({ block: 'nearest' });
    }, 0);
  }

  private trapTab(event: KeyboardEvent): void {
    const first = this.searchInput()?.nativeElement;
    const last = this.closeButton()?.nativeElement;

    if (!first || !last) {
      return;
    }

    const active = this.document.activeElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    } else if (active !== first && active !== last) {
      event.preventDefault();
      first.focus();
    }
  }

  private matchScore(item: CommandPaletteItem, query: string): number {
    const label = item.label.toLocaleLowerCase('en');
    const haystack = `${item.label} ${item.detail} ${item.keywords}`.toLocaleLowerCase('en');

    if (label === query) {
      return 120;
    }

    let score = label.startsWith(query) ? 100 : label.includes(query) ? 80 : 0;

    if (score === 0 && !haystack.includes(query)) {
      let position = 0;
      let previous = -2;
      score = 10;

      for (const character of query) {
        const found = haystack.indexOf(character, position);

        if (found < 0) {
          return -1;
        }

        score += found === previous + 1 ? 3 : 1;
        previous = found;
        position = found + 1;
      }
    } else if (score === 0) {
      score = 60;
    }

    if (item.detail.toLocaleLowerCase('en').includes(query)) {
      score += 4;
    }

    return score;
  }

  private readonly onSmallViewport = (event: MediaQueryListEvent): void => {
    if (event.matches && this.palette.isOpen()) {
      this.palette.close();
    }
  };

  private lockScroll(): void {
    if (this.locked) {
      return;
    }

    this.document.body.classList.add('palette-open');
    this.motion.stopScroll();
    this.locked = true;
  }

  private unlockScroll(): void {
    if (!this.locked) {
      return;
    }

    this.document.body.classList.remove('palette-open');
    this.motion.startScroll();
    this.locked = false;
  }

  private clearTimers(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }

    if (this.focusTimer) {
      clearTimeout(this.focusTimer);
      this.focusTimer = null;
    }

    if (this.scrollTimer) {
      clearTimeout(this.scrollTimer);
      this.scrollTimer = null;
    }
  }
}
