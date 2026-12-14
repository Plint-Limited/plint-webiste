import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonSize = 'default' | 'header';

@Component({
  selector: 'app-button',
  imports: [NgTemplateOutlet, RouterLink],
  templateUrl: './button.html',
  styleUrl: './button.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('default');
  readonly href = input<string | null>(null);
  readonly fragment = input<string | null>(null);
  /** Plain anchor link, for in-page fragments that skip router navigation. */
  readonly nativeHref = input<string | null>(null);
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);

  protected readonly classes = computed(
    () => `button button--${this.variant()} button--${this.size()}`,
  );
}
