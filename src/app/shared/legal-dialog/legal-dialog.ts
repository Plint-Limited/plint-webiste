import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import type { LegalDocument } from '../../content/privacy';

@Component({
  selector: 'app-legal-dialog',
  templateUrl: './legal-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(click)': 'onBackdropClick($event)',
  },
})
export class LegalDialog {
  readonly doc = input.required<LegalDocument>();
  readonly triggerLabel = input.required<string>();

  private readonly destroyRef = inject(DestroyRef);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly dialogTitle = viewChild.required<ElementRef<HTMLHeadingElement>>('dialogTitle');
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');

  private previousOverflow: string | null = null;

  protected readonly titleId = computed(() => {
    const slug = this.doc()
      .title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');

    return `legal-dialog-${slug}`;
  });

  constructor() {
    this.destroyRef.onDestroy(() => this.unlockScroll());
  }

  protected open(): void {
    const dialog = this.dialog().nativeElement;

    if (dialog.open) {
      return;
    }

    dialog.showModal();
    this.lockScroll();
    this.dialogTitle().nativeElement.focus();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected onBackdropClick(event: Event): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }

  protected onClose(): void {
    this.unlockScroll();
    this.trigger().nativeElement.focus();
  }

  private lockScroll(): void {
    if (this.previousOverflow !== null) {
      return;
    }

    this.previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  private unlockScroll(): void {
    if (this.previousOverflow === null) {
      return;
    }

    document.body.style.overflow = this.previousOverflow;
    this.previousOverflow = null;
  }
}
